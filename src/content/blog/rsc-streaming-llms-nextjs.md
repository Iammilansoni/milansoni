---
title: "What streams first in an AI dashboard?"
description: "React can reveal a page in pieces. A separate HTTP stream delivers an answer. Here’s how to tell which one is making a reader wait."
publishedAt: "2026-06-29"
categories: ["Frontend","Backend"]
tags: ["Next.js","React","SSE","Streaming"]
relatedProjectSlug: "miningniti"
---

An analyst opens a dashboard, chooses a document and asks a question. The navigation appears quickly. The list of sources takes a moment. Then the first sentence begins to appear.

That experience contains two distinct waits. One happens while loading the page. The other starts when the analyst submits a question. They need different tools and different measurements.

## Show the page around slow data

In a Next.js App Router page, React Server Components can fetch data on the server. A Suspense boundary lets React render a fallback for a slow section while the rest of the page becomes available.

This small layout example assumes `RecentFiles` is an async Server Component that loads the files itself.

```tsx
import { Suspense } from "react"
import RecentFiles from "./recent-files"

export default function Dashboard() {
  return (
    <main>
      <h1>Documents</h1>
      <Suspense fallback={<p>Loading files…</p>}>
        <RecentFiles />
      </Suspense>
    </main>
  )
}
```

Move the slow database call into `Dashboard` and await it before returning JSX, and that boundary arrives too late to cover the wait. This is a useful first check when a fallback never appears. The [Next.js streaming guide](https://nextjs.org/docs/app/getting-started/fetching-data) explains how to place boundaries around slow work.

## Follow the answer separately

Once the analyst asks a question, the dashboard already exists. The browser needs a way to add new information to it. MiningNiti’s [chat route](https://github.com/Iammilansoni/MiningNiti/blob/25eb01c056acf01999270c135c8f341b0831fe07/backend/app/api/v1/chat_stream.py) accepts a POST request and returns a stream of server-sent events, often shortened to SSE.

---

Here’s a shortened illustration of the wire format. Each blank line ends one event.

```text
event: sources
data: [{"file_name":"msha_part75.pdf","page_numbers":[14]}]

event: token
data: {"text":"The passage says"}

event: done
data: {"sources_count":1}
```

The browser can show the source while the model is still writing. A token event can contain a piece of a word or several words. The completion event gives the interface an explicit signal to stop showing progress.

## Handle the edges of the stream

Native `EventSource` opens a GET request. This endpoint needs a POST body, so a client can use `fetch` and parse the response stream with an SSE parser. A network chunk can end halfway through an event. Splitting each chunk into lines independently risks losing part of the answer.

I’d test a split inside a multi-byte character, two events arriving together and a connection closing before the completion signal. In the last case the interface should label the answer incomplete. When someone switches documents, cancel the old request and keep any late text out of the new conversation.

## Measure the two waits

For page loading, record navigation start and the time the file list becomes usable. For chat, start a fresh timer at submit and record the first source, first visible text and completion. If sources arrive quickly but text takes a long time, look at generation. If both are late, inspect retrieval and buffering along the HTTP path.

Streaming changes what people can do while they wait. A visible citation gives the analyst something useful to check before the answer finishes.
