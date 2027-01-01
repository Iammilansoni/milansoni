---
title: "When does an AI workflow need a graph?"
description: "Compare a fixed set of Python tasks with a LangGraph workflow that has to pause for missing information."
publishedAt: "2026-06-29"
categories: ["AI agents"]
tags: ["LangGraph","asyncio","Python","State machines"]
relatedProjectSlug: "miningniti"
---

Imagine a developer asks an assistant to prepare a refund. It finds the right operation, but the API requires a currency. The developer supplied an order number and an amount. Should the assistant retry extraction, ask for the currency or send the request?

The answer depends on what the system knows. Repeating the same extraction cannot tell you a currency the developer never supplied.

## Start with the next decision

In a fixed workflow, you can often write the steps down in advance. MiningNiti’s [document coordinator](https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/agents/orchestrator.py) runs a classifier, starts independent tasks and collects their results. Python’s `asyncio.gather` handles the concurrent part. The current implementation uses plain Python.

The refund example is a separate design exercise. The next step depends on whether the draft contains enough information to review. A **state machine** makes that rule visible by giving each situation a name and defining which transitions are allowed.

---

## Make missing information explicit

Here’s a small LangGraph example. It accepts a draft, checks three required fields and returns a decision. There’s deliberately no network call. A developer can test the routing policy without credentials or a payment service.

```python
from typing import TypedDict
from langgraph.graph import StateGraph, START, END

class Draft(TypedDict):
    fields: dict[str, str]
    status: str

def decide(state: Draft):
    required = ("order", "amount", "currency")
    ready = all(state["fields"].get(k, "").strip()
                for k in required)
    return "review" if ready else "ask"

graph = StateGraph(Draft)
graph.add_node("ask", lambda s: {"status": "needs input"})
graph.add_node("review", lambda s: {"status": "review draft"})
graph.add_conditional_edges(
    START, decide, {"ask": "ask", "review": "review"}
)
graph.add_edge("ask", END)
graph.add_edge("review", END)
app = graph.compile()
```

The input below takes the first branch. Supplying a currency and running the graph again changes the result.

```python
fields = {"order": "8820", "amount": "25"}
draft = {"fields": fields, "status": "new"}
assert app.invoke(draft)["status"] == "needs input"

fields["currency"] = "INR"
assert app.invoke(draft)["status"] == "review draft"
```

This only checks presence. A production integration would also validate the currency code, amount, authorisation and order ownership before allowing any action.

## Decide what must survive a pause

The example ends when it needs input. The caller holds the draft and submits it again. That works for a short form. If a reviewer might return tomorrow from another device, the application needs to remember the draft, identify the reviewer and detect edits that invalidate an earlier approval.

LangGraph offers [interrupts and checkpoints](https://docs.langchain.com/oss/python/langgraph/interrupts) for pausing and resuming work. A resumed node can run again from its beginning, so I’d keep irreversible actions out of the code that runs before a pause.

## What earns the extra complexity

For three required fields, I’d ship a plain function. The graph becomes useful when several branches have different owners, retries and resumption rules. Before introducing one, I’d draw the paths and write a test for each exit. If the drawing is a straight line with a few independent tasks, a small Python coordinator is usually easier to maintain.
