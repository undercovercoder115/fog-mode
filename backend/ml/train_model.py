import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestRegressor
from sklearn.preprocessing import OneHotEncoder
from sklearn.compose import ColumnTransformer
from sklearn.pipeline import Pipeline
from joblib import dump

# Load dataset
data = pd.read_csv("data/train_data.csv")

# Select input features and target
X = data.drop("actual_delay", axis=1)
y = data["actual_delay"]

# Identify categorical and numerical columns
categorical_features = ["weather", "day"]
numerical_features = ["hour", "previous_delay", "scheduled_delay"]

# Preprocess the data
preprocessor = ColumnTransformer([
    ("cat", OneHotEncoder(handle_unknown="ignore"), categorical_features)
], remainder="passthrough")

# Create Random Forest model
model = Pipeline([
    ("preprocessor", preprocessor),
    ("regressor", RandomForestRegressor(n_estimators=100, random_state=42))
])

# Split data into training and testing
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42
)

# Train model
model.fit(X_train, y_train)

# Evaluate model
score = model.score(X_test, y_test)
print("Model R2 Score:", score)

# Save trained model
dump(model, "delay_model.joblib")

print("Model trained and saved successfully!")