# Fog Mode
### Know before the platform does.

A smarter train-connection companion that helps travellers avoid missing connecting trains due to unexpected delays caused by winter fog and monsoon weather.

Built for **Winter Hacks 2026**.

> The fog is thick. Your connection is twenty minutes away. Know your risk before it's too late.

---

## The problem

Train timetables assume that trains run on time. But during winter fog and heavy monsoon rain, delays can disrupt carefully planned journeys.

Even a small delay in the first train can cause passengers to miss their connecting train, leading to long waiting hours, missed plans and unnecessary stress.

Fog Mode helps travellers understand their connection risk before reaching the junction. It estimates delays, considers platform transfer time and provides a clear risk assessment so passengers can plan ahead.

---

## Who it's for

| Users | What they get |
|---|---|
| Daily commuters | Better awareness of possible train delays and missed connections |
| Long-distance travellers | Connection risk assessment and alternative train information |
| Senior citizens | Extra transfer time through Accessibility Mode |
| Passengers travelling during fog and monsoon | Weather-based disruption awareness |

---

## What Fog Mode does

| Feature | Description |
|---|---|
| Train Delay Prediction | Uses a Random Forest model with weather, time, day and previous delay information to estimate train delays. |
| Connection Risk Assessment | Calculates the remaining time available after accounting for train delays and platform transfers. |
| Missed Connection Rescue | Displays alternative trains, departure times and waiting information where sample alternatives are available. |
| Platform Transfer Intelligence | Considers the time required to change platforms. |
| Accessibility Mode | Adds extra transfer time for passengers who may need more time to move between platforms. |
| Proactive Email Alerts | Sends an email when the saved journey's connection risk changes. |
| Delay Simulation | Allows users to simulate train delays and observe how their connection status changes. |
| Weather Awareness | Shows illustrative seasonal disruption patterns for fog and monsoon conditions. |
| Delay Ripple Analysis | Demonstrates how a delay in one train can affect the remaining journey. |
| Offline Journey Mode | Allows users to save their journey on their device and view it without an internet connection. |
| Why This Alert? | Explains why a particular connection has been classified as safe, moderate or high risk. |

---

## How it works

Fog Mode combines a React-based frontend, a Python AWS Lambda backend and a machine-learning module.

**Three simple steps:**

1. **Add your journey** — Enter your train arrival and departure details, along with the expected platform transfer time.
2. **Check the connection risk** — The system calculates the remaining connection time after considering delays and transfer requirements.
3. **Get an alert** — View your connection status and receive an email when the risk status changes.

### Connection risk calculation

The backend calculates the remaining connection buffer using:

`Remaining Buffer = Scheduled Gap - Predicted Delay - Transfer Time`

The connection is classified into three levels:

- **SAFE:** 20 minutes or more of remaining buffer.
- **MODERATE:** Between 5 and 19 minutes of remaining buffer.
- **HIGH:** Less than 5 minutes of remaining buffer.

---

## Architecture

Fog Mode follows an AWS-based backend architecture.

```text
              React Frontend
                    |
                    |
             AWS Lambda (Python)
                    |
             -----------------
             |               |
          DynamoDB         Amazon SNS
             |               |
        Journey Data     Email Alerts
             |
        EventBridge
       (Scheduled Checks)
```

The frontend communicates with AWS Lambda through a Lambda Function URL.

The backend stores journey information in DynamoDB and uses Amazon SNS to send email notifications when the connection risk changes.

EventBridge can trigger periodic checks of saved journeys.

A separate machine-learning module contains the delay prediction model and connection analysis logic.

---

## Machine Learning

Fog Mode includes a Random Forest Regression model for train delay estimation.

The model uses the following input features:

- Weather conditions
- Hour of travel
- Day of the week
- Previous train delay
- Scheduled delay

The model is trained using Scikit-learn and saved as a `.joblib` file.

The project also includes a connection analysis function that calculates the remaining connection buffer and classifies the risk.

**Note:** The machine-learning module is separate from the current AWS Lambda live-journey workflow. The frontend demonstration journeys also use illustrative sample data rather than live railway predictions.

---

## AWS Services Used

| AWS Service | Purpose |
|---|---|
| AWS Lambda | Runs the Python backend and journey risk calculations. |
| Amazon DynamoDB | Stores journey details and connection status. |
| Amazon SNS | Sends email notifications when risk status changes. |
| Amazon EventBridge | Supports scheduled journey rechecks. |

---

## Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React, Vite, JavaScript |
| Styling | Tailwind CSS |
| Animations | GSAP, Lenis |
| Backend | Python, AWS Lambda |
| Database | Amazon DynamoDB |
| Notifications | Amazon SNS |
| Scheduling | Amazon EventBridge |
| Machine Learning | Scikit-learn, Random Forest Regression |
| Data Processing | Pandas |
| Model Storage | Joblib |

---

## Repository Structure

```text
fog-mode/
│
├── backend/
│   ├── lambda_function.py
│   ├── test_risk.py
│   │
│   └── ml/
│       ├── journey_engine.py
│       ├── prediction.py
│       ├── train_model.py
│       ├── delay_model.joblib
│       └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── data/
│   │   ├── hooks/
│   │   ├── sections/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

---

## Local Development

### Prerequisites

- Node.js and npm
- Python
- AWS account with the required permissions
- Configured AWS Lambda Function URL
- Configured DynamoDB table and SNS topic

### Frontend Setup

Clone the repository:

```bash
git clone <your-repository-url>
cd fog-mode
```

Navigate to the frontend folder:

```bash
cd frontend
```

Create your environment file:

```bash
copy .env.example .env
```

Add your AWS Lambda Function URL to `.env`:

```env
VITE_API_URL=https://a4qhfistekyscvukg66nndw2zu0mgpoe.lambda-url.ap-south-1.on.aws/

```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

To create a production build:

```bash
npm run build
```

### Backend Setup

The backend requires Python and the Boto3 AWS SDK.

Install the dependency:

```bash
pip install boto3
```

Configure the required AWS resources and environment variable:

```text
TOPIC_ARN=YOUR_SNS_TOPIC_ARN
```

Deploy `lambda_function.py` to AWS Lambda with the required IAM permissions and DynamoDB table configuration.

---

## Important Notes & Limitations

- Train delays in the frontend demonstration are simulated and do not represent actual railway updates.
- The sample journeys and weather patterns are illustrative.
- The live AWS connection-monitoring section uses saved journey details and simulated delay updates.
- The project does not currently connect to an official live railway delay API.
- The machine-learning prediction module is included separately and is not currently integrated into the live AWS workflow.
- Email notifications depend on correct Amazon SNS configuration and permissions.
- Offline journey information is stored locally on the user's device.

---

## Team

| Member | Contribution |
|---|---|
| Ms. Janhavi Shingre | Project development |
| Ms. Navneeta Joshi | Backend logic (Python) |
| Ms. Mallika Naygar| Project development |

---

## AI Tools Used

Claude (Anthropic) was used to assist with project planning, code development, debugging and implementation support.

---

**Fog Mode : Know before the platform does.**

Built for Winter Hacks 2026.
