
import json
import os
import uuid
from datetime import datetime, timedelta, timezone

import boto3


# Connect to AWS services
table = boto3.resource("dynamodb").Table("trips")
sns = boto3.client("sns")

TOPIC_ARN = os.environ["TOPIC_ARN"]

IST = timezone(timedelta(hours=5, minutes=30))


def now_ist():
    return datetime.now(IST).replace(tzinfo=None)


def check_risk(trip, now):
    """Calculate connection risk."""

    arrival = (
        datetime.fromisoformat(trip["arrival"])
        + timedelta(minutes=int(trip["delay"]))
    )

    departure = datetime.fromisoformat(trip["departure"])

    # Calculate how old the last update is
    silent = (
        now - datetime.fromisoformat(trip["updated_at"])
    ).total_seconds() / 60

    extra = min(max(int(silent // 2), 0), 30)

    best = arrival + timedelta(
        minutes=int(trip["walk_min"])
    )

    worst = arrival + timedelta(
        minutes=int(trip["walk_max"]) + extra
    )

    if worst <= departure:
        return "SAFE"

    if best > departure:
        return "LIKELY MISSED"

    return "AT RISK"


def alert_if_needed(trip):

    status = check_risk(trip, now_ist())

    old = trip.get("status", "SAFE")

    # Send email only if status changes
    if status != old:

        if status == "SAFE":
            message = "Good news: your connection looks safe again."

        else:
            message = (
                f"Your connection is {status}. "
                f"Next train you could take: {trip['backup']}"
            )

        sns.publish(
            TopicArn=TOPIC_ARN,
            Subject=f"Fog Mode: {status}",
            Message=message
        )

    trip["status"] = status

    table.put_item(Item=trip)

    return trip


def all_trips():

    items = table.scan()["Items"]

    for trip in items:
        for key in ("delay", "walk_min", "walk_max"):
            trip[key] = int(trip[key])

    return items


def reply(data, code=200):

    return {
        "statusCode": code,
        "headers": {
            "Content-Type": "application/json"
        },
        "body": json.dumps(data)
    }


def lambda_handler(event, context):

    try:
        if "body" in event:
            body = event["body"]
            data = json.loads(body) if isinstance(body, str) else body
        else:
            data = event

        action = data.get("action")

        stamp = now_ist().isoformat(timespec="seconds")

        # CREATE A NEW JOURNEY
        if action == "create":

            trip = {
                "id": str(uuid.uuid4()),
                "status": "SAFE",
                "delay": 0,
                "updated_at": stamp
            }

            for key in ("arrival", "departure", "backup"):
                trip[key] = data[key]

            trip["walk_min"] = int(data["walk_min"])
            trip["walk_max"] = int(data["walk_max"])

            if trip["walk_min"] > trip["walk_max"]:
                return reply(
                    {"error": "Fastest transfer cannot exceed slowest transfer"},
                    400
                )

            return reply(alert_if_needed(trip))

        # UPDATE TRAIN DELAY
        if action == "update":

            trip = table.get_item(
                Key={"id": data["id"]}
            ).get("Item")

            if not trip:
                return reply(
                    {"error": "trip not found"},
                    404
                )

            for key in ("walk_min", "walk_max"):
                trip[key] = int(trip[key])

            trip["delay"] = int(data["delay"])
            trip["updated_at"] = stamp

            return reply(alert_if_needed(trip))

        # LIST ALL JOURNEYS
        if action == "list":

            return reply(all_trips())

        # CHECK JOURNEYS (EVENTBRIDGE)
        if action == "check":

            now = now_ist()

            for trip in all_trips():

                if datetime.fromisoformat(
                    trip["departure"]
                ) > now:

                    alert_if_needed(trip)

            return reply({"ok": True})

        return reply(
            {"error": "unknown action"},
            400
        )

    except (KeyError, ValueError, TypeError, json.JSONDecodeError) as error:

        return reply(
            {"error": str(error)},
            400
        )

    except Exception:

        return reply(
            {"error": "Internal server error"},
            500
        )
