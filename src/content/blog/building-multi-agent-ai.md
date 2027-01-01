---
title: "Why MiningNiti runs its agents in stages"
description: "A document can be searchable while part of its analysis is missing. Here’s how I separate those outcomes for a reviewer."
publishedAt: "2024-03-12"
categories: ["AI agents","Backend"]
tags: ["FastAPI","Python","asyncio","MiningNiti"]
relatedProjectSlug: "miningniti"
---

A safety reviewer uploads a PDF and gets a summary, a list of names and an empty safety section. Did the software find no hazards? Did it skip that check? Or did the model fail halfway through?

Those three outcomes call for different decisions. That’s the design problem behind MiningNiti’s document pipeline.

> **A note on the timeline.** Our team’s original prototype won Smart India Hackathon 2023 and received recognition from CMPDI and Coal India. I started the independent rebuild in June 2025. This revised article describes that later code.

## Keep the page number

Finding evidence starts before an agent sees the file. The [document worker](https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/services/document_service.py) extracts text and tables from the PDF. Pages with very little readable text can go through optical character recognition. The worker splits the result into passages and stores the page references with them.

That last detail matters when the answer comes from a table. A reviewer needs to see which heading goes with a number and which footnote qualifies it. Opening the original page gives them that context.

## Wait for one decision

The classifier reads the document first. Its category decides whether the safety check should run. For example, the current [coordinator](https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/agents/orchestrator.py) skips that check for a regulatory document. Extraction and summarisation can still proceed.

---

Neither the summary nor the list of entities needs the other’s answer. Running them together saves waiting for one to finish before starting the other. The following simplified Python example shows how I would keep task names attached to their results.

```python
import asyncio

async def collect(jobs):
    names = list(jobs)
    values = await asyncio.gather(
        *(jobs[name] for name in names),
        return_exceptions=True,
    )
    return dict(zip(names, values))
```

Here `jobs` maps names to awaitables. An exception appears alongside the successful results. The caller still has to examine each value, record what failed and decide whether the rest can be used. Returning exceptions alone does none of that work.

## Keep incomplete results visible

The rebuild records incomplete sections in metadata and keeps failed or partial analyses out of the [cache](https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/services/analysis_cache.py). Otherwise a temporary provider outage could keep returning the same incomplete report after the service recovered.

I would test the distinction by forcing just the summariser to fail. The entity results should survive, the summary should be marked unavailable and a retry should get another chance to produce a complete report. The [failure tests](https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/tests/unit/test_agents_and_external_failures.py) are a starting point for checking those behaviours.

## Give the reviewer control

The fifth agent has a different job. A reviewer asks it to compare an operating procedure with individual clauses. That requires a chosen procedure and a set of requirements. Running it automatically on every upload would force the system to guess what to compare.

A separate question about the document uses search and the indexed passages. It doesn’t need another round of document analysis. Keeping these paths separate lets someone look up a page even if they still need to investigate an incomplete report.
