
def analyze_connection(
    predicted_delay,
    scheduled_gap,
    transfer_time
):
    # Calculate remaining connection buffer
    remaining_buffer = (
        scheduled_gap - predicted_delay - transfer_time
    )

    # Classify connection risk
    if remaining_buffer >= 20:
        risk = "SAFE"
        recommendation = "Your connection looks manageable."

    elif remaining_buffer >= 5:
        risk = "MODERATE"
        recommendation = "Your connection is tight. Be prepared."

    else:
        risk = "HIGH"
        recommendation = "You may miss your connecting train."

    return {
        "predicted_delay": predicted_delay,
        "remaining_buffer": remaining_buffer,
        "connection_risk": risk,
        "recommendation": recommendation
    }


# Test the function
if __name__ == "__main__":
    result = analyze_connection(
        predicted_delay=38.56,
        scheduled_gap=60,
        transfer_time=10
    )

    print(result)
