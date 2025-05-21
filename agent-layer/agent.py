# ./agent-layer/agent.py
import os
import requests
import logging
from typing import TypedDict, List, Optional
from pathlib import Path
from flask import request

from dotenv import load_dotenv
from langchain_openai import ChatOpenAI
from langchain.output_parsers import StructuredOutputParser, ResponseSchema
from langchain_core.messages import BaseMessage, HumanMessage, AIMessage
from langgraph.graph import StateGraph

# Load .env.root from the project root
dotenv_path = Path("/code/.env.root")
load_dotenv(dotenv_path=dotenv_path)


openai_key = os.getenv("OPENAI_API_KEY")
print("🔐 Loaded OPENAI key:", openai_key[:10], "...")
assert openai_key, "OPENAI_API_KEY not found in /code/.env.root"

llm = ChatOpenAI(model="gpt-4.1-mini", temperature=0, openai_api_key=openai_key)


# LangGraph-compatible state
class AgentState(TypedDict):
    user_input: str
    api_response: Optional[str]
    parsed_command: Optional[str]
    endpoint: Optional[str]
    payload: Optional[dict]
    messages: List[BaseMessage]
    method: Optional[str]


# Output parsing schema
response_schemas = [
    ResponseSchema(name="endpoint", description="API endpoint, e.g. /transactions/buy"),
    ResponseSchema(name="method", description="GET or POST"),
    ResponseSchema(
        name="payload", description="Dictionary payload for POST, or empty if GET"
    ),
]
parser = StructuredOutputParser.from_response_schemas(response_schemas)


# Step 1: Interpret user input
def interpret_input(state: AgentState) -> AgentState:
    message_history = "\n".join(
        [f"{m.type.capitalize()}: {m.content}" for m in state.get("messages", [])]
    )
    classify_prompt = (
        f"{message_history}\n"
        f"User: {state['user_input']}\n\n"
        "Decide whether this message is asking to perform an internal backend API action (like buying stocks, selling stocks or asking for portfolio information) "
        "or asking a general question (e.g., definitions, explanations, asking for advice).\n"
        "Respond with only one word: 'api' or 'chat'"
    )

    classification = llm.invoke(classify_prompt).content.strip().lower()

    if classification != "api":
        chat_context = "\n".join(
            [f"{m.type.capitalize()}: {m.content}" for m in state.get("messages", [])]
        )
        chat_prompt = (
            f"{chat_context}\n"
            f"User: {state['user_input']}\n\n"
            "You are a helpful AI assistant for a stock trading platform. "
            "Answer the user's question clearly and accurately. "
            "Keep responses concise and factual."
        )

        answer = llm.invoke(chat_prompt)
        return {
            **state,
            "api_response": answer.content,
            "parsed_command": None,
        }

    # Proceed with API command parsing
    prompt = (
        f"{message_history}\n"
        f"User: {state['user_input']}\n\n"
        "You are a helpful AI assistant for a stock trading platform.\n"
        "Interpret the user's request and return a JSON object with:\n"
        "- endpoint (e.g. /transactions/buy/{stock_id}), where {stock_id} is the ticker symbol\n"
        "- method (GET or POST)\n"
        "- payload:\n"
        "    - For /transactions/buy/{stock_id}, use 'nrOfItems' only (ticker goes into the path).\n"
        "    - For /transactions/sell/{stock_id}, use 'quantity' only.\n"
        "    - For /transactions/withdraw, use 'amount', 'iban', and 'bic'.\n"
        "For GET requests, use null or omit 'payload'.\n"
        "Use GET /transactions/portfolio to get the user's current portfolio"
        f"{parser.get_format_instructions()}"
    )

    result = llm.invoke(prompt)
    try:
        parsed = parser.parse(result.content)
        return {
            **state,
            "endpoint": parsed["endpoint"],
            "method": parsed["method"],
            "payload": parsed.get("payload"),
            "parsed_command": result.content,
        }
    except Exception as e:
        return {
            **state,
            "api_response": f"Error parsing GPT response: {e}\n\nRaw output:\n{result.content}",
            "parsed_command": None,
        }


# Step 2: Call the API
def call_api(state: AgentState) -> AgentState:
    if not state.get("method") or not state.get("endpoint"):
        return {
            **state,
            "api_response": "Error: Missing method or endpoint. Could not perform API call.",
        }

    # Forward the user’s JWT from the incoming /chat call if present,
    # otherwise fall back to any static service token.
    headers = {}
    auth = request.headers.get("Authorization")
    if auth:
        headers["Authorization"] = auth
    elif os.getenv("FORWARD_AUTH_HEADER"):
        headers["Authorization"] = os.getenv("FORWARD_AUTH_HEADER")
    
    api_base = "http://backend:8000/api"
    url = f"{api_base}{state['endpoint']}"
    try:
        if state["method"].upper() == "POST":
            response = requests.post(url, json=state.get("payload"), headers=headers)
        else:
            response = requests.get(url, headers=headers)
        #logging.info("api response:", response.text)
        return {**state, "api_response": response.text}
    except Exception as e:
        return {**state, "api_response": f"API call failed: {e}"}


# Step 3: friendly response
def respond_to_user(state: AgentState) -> dict:
    updated_messages = state.get("messages", []) + [
        HumanMessage(content=state["user_input"]),
        AIMessage(content=state["api_response"]),
    ]

    summary_prompt = f"""
You are an AI assistant in a stock trading fintech application.

The user said:
\"\"\"{state["user_input"]}\"\"\"

The backend returned:
\"\"\"{state["api_response"]}\"\"\"

Write a helpful, conversational response, explaining what the portfolio change was, if there was a backend response. If there was no backend answer, just answer the question/command. Be concise and clear.
"""

    summary = llm.invoke(summary_prompt)

    return {
        "user_input": state["user_input"],
        "parsed_command": state.get("parsed_command"),
        "api_response": summary.content,
        "messages": updated_messages,
    }


# Build LangGraph
graph = StateGraph(AgentState)
graph.add_node("interpret", interpret_input)
graph.add_node("api_call", call_api)
graph.add_node("respond", respond_to_user)

graph.set_entry_point("interpret")
graph.add_conditional_edges(
    "interpret", lambda state: "respond" if not state.get("endpoint") else "api_call"
)
graph.add_edge("api_call", "respond")
graph.set_finish_point("respond")


agent_graph = graph.compile()


# Entry point for Flask server
def handle_user_message(
    message: str, previous_messages: Optional[List[BaseMessage]] = None
) -> dict:
    initial_state: AgentState = {
        "user_input": message,
        "api_response": None,
        "parsed_command": None,
        "endpoint": None,
        "payload": None,
        "method": None,
        "messages": previous_messages or [],
    }
    return agent_graph.invoke(initial_state)
