---
title: "How a broken search passed my tests"
description: "MiningNiti could find the right page even when keyword search returned nothing. Here’s the test that exposed the problem."
publishedAt: "2026-06-29"
categories: ["Search","Backend"]
tags: ["PostgreSQL","pgvector","RAG","Rank fusion"]
relatedProjectSlug: "miningniti"
---

Look for **30 CFR 75.400** in a book of mine safety rules. An answer about a neighbouring clause might sound convincing. For a reviewer checking the exact wording, it’s a miss.

I had two ways to find the right passage in MiningNiti. One looked for words and numbers. The other searched by meaning. My tests measured what came out at the end, and the results looked good. Then I checked the first list on its own. It was empty.

## Where the words went

The old query used PostgreSQL’s trigram similarity operator. A trigram is a group of three characters. Comparing groups works well for two short strings, such as a name and a misspelling of that name.

I was comparing a short question with an entire passage. Even when the passage contained the exact search phrase, it also contained hundreds of other characters. In the [search implementation notes](https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/services/hybrid_search.py), the comparison scored around 0.13 against a default threshold of 0.30. The passage never made it onto the list.

I switched to PostgreSQL full-text search. A stored `tsvector` records searchable terms, and a GIN index helps find passages containing them. The second search still uses pgvector to find passages with similar meanings.

---

## Combining unlike scores

A cosine similarity and a full-text score mean different things. Adding them gives whichever scale happens to be larger more influence. I used **reciprocal rank fusion**, which only needs the position of each result.

Imagine two passages. A is first for keywords and fourth for meaning. B is first for meaning and missing from the keyword list. Here is a small version of the calculation, using one-based ranks.

```python
def score(*ranks: int) -> float:
    return sum(1 / (60 + rank) for rank in ranks)

print(round(score(1, 4), 4))  # A → 0.0320
print(round(score(1), 4))     # B → 0.0164
```

A wins because both searches found it. Now remove the keyword list. A drops behind B. The next model reads the question together with each shortlisted passage and can still put A first. That recovery is useful to a reader and misleading to a developer checking whether both searches work.

## Testing each failure separately

The [retrieval suite](https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/tests/eval/test_retrieval_eval.py) now asks three different questions.

| Check | Failure it catches |
| --- | --- |
| Does keyword search return rows? | An index or query that silently returns nothing |
| Do 75.323 and 75.400 find different expected passages? | A result that looks relevant but points to the wrong clause |
| Are the expected passages in the final five? | A regression in the combined ranking |

The [labelled set](https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/tests/eval/golden_set.py) has 12 questions over 130 passages. Average recall in the top five was 95.8% in the recorded run. The build fails below 85%. The test uses local embeddings, so it can run without a hosted model key.

## What I would measure next

I’d collect more examples where a single digit changes the right answer, then compare keyword search, vector search and the combined system on those examples. I’d also count how often the correct passage disappears **before** reranking. A reranker can repair a poor ordering. It cannot recover a page it never sees.
