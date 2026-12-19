
from joblib import load
import pandas as pd

# Load the trained model
model = load("delay_model.joblib")


def predict_delay(weather, hour, day, previous_delay, scheduled_delay=0):

    # Prepare input data
    input_data = pd.DataFrame([{
        "weather": weather,
        "hour": hour,
        "day": day,
        "previous_delay": previous_delay,
        "scheduled_delay": scheduled_delay
    }])

    # Predict train delay
    predicted_delay = model.predict(input_data)[0]

    return max(0, round(float(predicted_delay), 2))


# Test the prediction
if __name__ == "__main__":
    result = predict_delay(
        weather="fog",
        hour=10,
        day="Monday",
        previous_delay=15
    )

    print("Predicted Train Delay:", result, "minutes")
