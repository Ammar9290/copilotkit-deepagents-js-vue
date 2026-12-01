# printed on the page verbatim — NOT run by this repo (Python; this harness is TypeScript).
from deepagents import create_deep_agent
from src.a2ui_fixed_schema import search_flights

agent = create_deep_agent(
    tools=[search_flights, ...],
    ...
)
