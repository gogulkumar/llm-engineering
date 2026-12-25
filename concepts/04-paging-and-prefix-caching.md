# 4. Stop wasting desk space: paging and shared notes

## The restaurant that gives everyone a table for 40

![Reserving space for the longest chat fits 48 chats. Giving out small tables as needed fits 244.](../images/23-table-for-40.png)

Someone walks in. How much desk space should you give their notes? You don't know how long the chat will get.

The old way was to play it safe: reserve space for the longest possible chat. That's like giving every couple a table for 40, just in case. The restaurant is "full" with ten people in it.

The better way: give out **small pieces of space, only when needed**. Need more? Here's another piece. The pieces don't have to be side by side, because a little list says where everyone's pieces are.

That's **PagedAttention**. Your computer has used the same trick for its own memory for decades.

```mermaid
flowchart LR
    A["Asha's chat<br/>needs 3 pieces"] --> T["The list:<br/>who has which piece"]
    B["Ben's chat<br/>needs 2 pieces"] --> T
    T --> M1["piece 1: Asha"]
    T --> M2["piece 2: Ben"]
    T --> M3["piece 3: Asha"]
    T --> M4["piece 4: Ben"]
    T --> M5["piece 5: Asha"]
    T -.-> M6["piece 6: free"]
```

Same desk, both ways (`python labs/paging.py`, with made-up chat lengths):

```
reserve max    48 requests fit, 18.0% of KV memory holds real tokens
paged         244 requests fit, 99.3% of KV memory holds real tokens
```

Five times more people, on the same desk. The [real paper](https://arxiv.org/abs/2309.06180) from 2023 found 2 to 4 times more work done than the other systems of that time. Today nearly everyone does this, so don't expect that jump if you already use a modern server.

### The catch

You've now let in more people than you can hold if *everyone* writes a lot. It's like an airline overselling seats. Usually fine. Sometimes the desk fills up in the middle of someone's answer.

Then someone's notes get thrown out, and that person's chat has to be read again later. Their answer pauses. This is called **preemption**. Once in a while is okay. All the time means you're doing the same work twice. That's [Scenario 4](../scenarios/04-memory-runs-out.md).

## Shared notes

![With the clock at the top of the prompt, the manual is read again every time. With the clock at the bottom, it is already read.](../images/10-clock-on-top.png)

Say every chat in your app starts with the same 6,000 tokens of instructions. Why take the same notes again for each person? Take them once, keep them, and let everyone use them.

That's **prefix caching**. "Prefix" just means "the beginning".

```mermaid
flowchart LR
    P["Your instructions<br/>6,000 tokens<br/>notes taken once"] --> U1["Asha's question"]
    P --> U2["Ben's question"]
    P --> U3["Carla's question"]
```

**The one rule that trips everyone up: the beginning has to match exactly, starting from the very first word.** Change one early word and all the notes after it are useless.

```
Bad:   [Time: 14:03:22] [instructions] [tools] [question]    ← time changes, so nothing can be reused
Good:  [instructions] [tools] [Time: 14:03:22] [question]    ← instructions and tools are reused
```

Same words, different order, completely different speed.

A few honest limits:
- It makes **reading** faster. Writing stays the same speed.
- Each server has its own notes. Send someone to a different server and those notes aren't there.
- Old notes get thrown out when space is needed.
- Be careful sharing between different customers. If a reply comes back suspiciously fast, that hints someone else already sent the same text. vLLM has a setting called `cache_salt` to keep customers apart.

## Three things people mix up

- **KV cache:** notes used *while writing one answer*.
- **Prefix caching:** keeping those notes for *the next request* that starts the same way.
- **Response cache:** saving *the finished answer* and skipping the AI completely.

Get these straight and you'll sound better than most people in the interview.

**Next:** [three famous speed tricks](05-making-one-gpu-faster.md)
