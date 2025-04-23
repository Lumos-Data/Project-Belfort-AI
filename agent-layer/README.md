# Agent

This is the main LLM agent connecting the different parts of the platform together.
!Work in progress, currently only connected to the mock portfolio API!

## Getting Started

1. Install required dependencies:
   ```
   pip -r requirements.txt
   ```

2. Set up the .env file for the OpenAI API:
   - Contact Gergő for the API key
   - Create .env file in the \agent-layer folder
   - Add OPENAI_API_KEY= [key] to the file

3. Run the agent:
   ```
   python app.py
   ```

The server will start on http://localhost:8888

## Tested inputs:
-curl -X POST "http://localhost:8888/chat" -H "Content-Type: application/json" -d "{\"session_id\": \"demo123\", \"message\": \"What's my balance now?\"}"
-curl -X POST "http://localhost:8888/chat" -H "Content-Type: application/json" -d "{\"session_id\": \"demo123\", \"message\": \"Sell 5 AAPL\"}"
-curl -X POST "http://localhost:8888/chat" -H "Content-Type: application/json" -d "{\"session_id\": \"demo123\", \"message\": \"Buy 5 AAPL\"}"

Expected response something like:
{"api_response":"{\n  \"new_cash_amount\": 9123.85,\n  \"old_cash_amount\": 10000.0\n}\n","parsed_command":"```json\n{\n\t\"endpoint\": \"/transactions/buy\",\n\t\"method\": \"POST\",\n\t\"payload\": {\n\t\t\"product_id\": \"AAPL\",\n\t\t\"nrOfItems\": 5\n\t}\n}\n```","session_id":"demo123","user_input":"Buy 5 AAPL"}

## Next steps
-Return text response
-Connect to frontend
-News integration