
from datetime import datetime

from lambda_function import check_risk


now = datetime.fromisoformat("2026-12-19T10:00:00")

# Test 1: Enough transfer time
safe_trip = {
    "arrival": "2026-12-19T10:00:00",
    "departure": "2026-12-19T11:00:00",
    "delay": 0,
    "updated_at": "2026-12-19T10:00:00",
    "walk_min": 10,
    "walk_max": 15
}

# Test 2: Connection is tight
risk_trip = {
  "arrival": "2026-12-19T10:00:00",
"departure": "2026-12-19T10:12:00",
"delay": 0,
"updated_at": "2026-12-19T10:00:00",
"walk_min": 10,
"walk_max": 15
}

# Test 3: Not enough transfer time
missed_trip = {
    "arrival": "2026-12-19T10:00:00",
"departure": "2026-12-19T10:05:00",
"delay": 0,
"updated_at": "2026-12-19T10:00:00",
"walk_min": 10,
"walk_max": 15
}

print("SAFE:", check_risk(safe_trip, now))
print("AT RISK:", check_risk(risk_trip, now))
print("LIKELY MISSED:", check_risk(missed_trip, now))
