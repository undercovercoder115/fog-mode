# Fog Mode
Helps travellers avoid missing train connections in winter fog. Built for Winter Hacks 2026.

## How it works
React website -> AWS Lambda (Python) -> DynamoDB. EventBridge re-checks every 5 minutes,
and SNS emails the user when the risk changes (Safe / Moderate / High).

## AWS services used
Lambda, DynamoDB, SNS, EventBridge

## Run the website
    cd frontend
    copy .env.example .env      (then paste your Lambda Function URL inside)
    npm install
    npm run dev

## Notes
- Train delays are simulated with buttons; there is no easy public live delay API.
- The "Try it with a journey" section uses illustrative sample data.
- The "Watch a real connection" section uses the live AWS backend.

## Team
Ms.Janhavi Shingre : AWS services and planning the draft ,
Ms.Navneeta Joshi : backend logic(python) ,
Ms.Mallika 

## AI tools used
Claude (Anthropic) was used to plan the project and to help write and debug code.
