---
title: "Why a fast query can slow down FastAPI"
description: "A practical guide to tracing database waits and checking whether synchronous work is blocking an async worker."
publishedAt: "2026-09-03"
categories: ["Backend"]
tags: ["Python","FastAPI","OpenTelemetry","Tracing"]
relatedProjectSlug: "miningniti"
---

Imagine a database reports that a query took 20 milliseconds, yet several unrelated requests slow down whenever that query runs. Both observations can be true. A database timer sees what happens inside the database. The application also spends time waiting for connections, moving rows and sharing a worker with other requests.

The timings here are illustrative. MiningNiti’s [search code](https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/services/hybrid_search.py) uses a synchronous SQLAlchemy session, which makes it a useful example of where to look. This is how I’d investigate the risk with OpenTelemetry.

## Find the missing time

A trace is a record of one operation and the smaller operations inside it. Each timed operation is called a **span**. Begin with an HTTP request span and add a child span around the whole database lookup.

---

Imagine a 180 ms request. The application lookup takes 140 ms and the database reports 20 ms of execution. There are roughly 120 ms inside the lookup to investigate. A connection pool wait, network transit and conversion of rows into Python objects are all candidates.

Avoid adding the parent and child durations together. Those 140 ms already include the query. Overlapping requests also need a shared timeline if you want to see whether one delayed another.

## Trace the whole lookup

This snippet assumes an OpenTelemetry SDK and exporter are already configured. The [FastAPI instrumentation guide](https://opentelemetry-python-contrib.readthedocs.io/en/latest/instrumentation/fastapi/fastapi.html) covers the request spans. The wrapper adds a name for the operation the application cares about.

```python
from opentelemetry import trace

tracer = trace.get_tracer("document-search")

def lookup(session_factory, statement):
    with tracer.start_as_current_span("passages.lookup") as span:
        with session_factory() as session:
            rows = session.execute(statement).mappings().all()
            span.set_attribute("result.count", len(rows))
            return [dict(row) for row in rows]
```

The wrapper includes connection acquisition, query execution, materialisation and session cleanup. A separate SQL instrumentation span can narrow the search. Keep raw questions, credentials and document contents out of attributes. A result count is usually enough to spot an unexpectedly large response.

## Check the event loop

A single span can show elapsed time. It cannot establish that the worker was blocked. For that, run a cheap endpoint alongside the slow one in a controlled single-worker test. Measure event-loop delay and the cheap endpoint’s tail latency as concurrency rises.

A synchronous database call inside `async def` can occupy the event-loop thread until it returns. One experiment is to move the **entire** synchronous operation into a worker thread.

```python
import asyncio

async def fetch_passages(session_factory, statement):
    return await asyncio.to_thread(
        lookup, session_factory, statement
    )
```

Create and close the session in the worker, as the wrapper does above. Sharing a mutable session across concurrent tasks creates another problem.

## Repeat the same load

Keep the database, pool size, requests and concurrency fixed. Compare the slow route, the cheap route, pool wait and loop delay before and after the change. If loop delay drops while pool wait grows, the bottleneck may have moved to the database. Adding more threads could make that worse.

For a longer-term change, I’d compare an async driver with the bounded worker approach. The useful result is a repeatable improvement for concurrent callers, measured alongside the cost to the database.
