# "We'd add more servers"

Arjun was having a great interview. Until this:

> "What happens when your app has 100,000 users at the same time?"

Easy. "We'd add more servers."

> "Okay. And if the AI itself is the slow part?"

Silence. The clock on the wall got very loud.

He'd built five AI apps. People used them. People *liked* them. And he had just found out that he had no idea what happened after he pressed Enter.

They were very nice about it. They said they'd be in touch. They weren't.

## The phone call

That night he called his friend Maya. She keeps AI systems running for a living, which mostly means she gets woken up at 3 a.m.

"So what was the right answer?" he asked. "More *GPUs*?"

"How many?"

"...A lot?"

"That's your problem," said Maya. "You weren't wrong. You were *empty*. You gave them surgery before asking where it hurts."

She made him write down [six questions](00-the-method.md):

*What are we really asking? How much work is it? What runs out first? What's the cheapest fix? What do we give up? How will we know it worked?*

"That's it?" said Arjun.

"That's it. Now picture a helper at a desk."

## The helper at the desk

"The desk is the GPU. On it sits a huge rulebook. That's the AI model. Your message comes in, and the helper [reads it, then writes back one word at a time](concepts/01-inside-one-call.md). Before *each* word, it flips through the whole rulebook."

"Every word? That's insane."

"That's Tuesday. And so it doesn't have to re-read your chat for every word, it [takes notes](concepts/02-memory-and-kv-cache.md). The notes go on the desk too."

Arjun looked at his drawing. The rulebook. The notes. The edge of the desk.

"So... what happens when the desk is full?"

Maya smiled. "*Now* you're asking good questions."

```mermaid
flowchart LR
    Y["Your message"] --> H["The helper reads it,<br/>then writes one word<br/>at a time"]
    B["The rulebook<br/>(the AI model)"] --> H
    H <--> N["Notes on your chat<br/>they grow with every word"]
    N --> Q{"Is the desk full?"}
    Q -->|"not yet"| H
    Q -->|"yes"| T["Now you have<br/>a problem"]
```

"Friends call me when things break," she said. "Come along. You'll learn more from ten disasters than from ten books."

## The disasters

The first one was his own. His study app got shared in a big student group, and by evening [everyone was getting errors](scenarios/01-api-rate-limits.md). He told the app to just keep trying. That made it worse. *You can run out of AI without owning any*, he wrote in his notebook.

Next, an office where the chat [froze in the middle of sentences](scenarios/03-long-documents-freeze-chat.md). "It's their Wi-Fi," said Arjun. It wasn't. Every time somebody uploaded a long document, the helper stopped to read it, and everyone else just sat there.

Then a companion app that worked fine at lunch and [fell apart by 9 p.m.](scenarios/04-memory-runs-out.md), with the same number of people. The fix was to let *fewer* people in at once. Everything got faster. Arjun made Maya explain that twice.

A support bot [read its whole manual before every single reply](scenarios/05-agent-with-a-huge-prompt.md). The cause was one line at the top of the prompt: the time. They moved it to the bottom. That was the whole fix.

Then came the football app. Goal! Everyone asked "what happened?" at once, and [the whole thing choked](scenarios/06-traffic-spike.md). "Turn on more servers!" said Arjun. By the time they'd have started, the match would have moved on. Turning some people away made 2.5 times *more* people happy.

"That feels wrong," he said.

"It feels rude," said Maya. "It isn't wrong."

By now he was guessing before she could ask. He was still wrong a lot, but he was wrong in *interesting* ways.

- He [squeezed a giant model onto two GPUs](scenarios/07-model-does-not-fit.md) and was very proud, until the fifth person logged in. *A sofa that fits the room exactly leaves nowhere to stand.*
- He had [ten million tickets to label by morning](scenarios/08-overnight-batch.md), and found out that when nobody's waiting, nearly every rule flips.
- He called a phone assistant and listened to [four seconds of silence](scenarios/09-voice-assistant.md). The AI was writing its whole speech before opening its mouth.
- He met a company whose [bill had doubled](scenarios/10-bill-doubled.md) with almost no new users. Their AI agent was retelling the whole story from the start at every step.
- He looked at a screen that said [GPU: 100%](scenarios/11-gpu-at-100-percent.md) and, for the first time, did *not* say "buy more GPUs".

## The bad night

Then one server out of ten broke. Just one. Four minutes later, [all ten were down](scenarios/12-one-server-dies.md).

"But we still had nine," said Arjun, at 3 a.m., in his socks.

"Ten people are carrying a table," said Maya. "One lets go."

He got it straight away. He wished he hadn't.

## The one that was his fault

He made an app twice as fast. Everyone cheered. Someone brought cake.

Three weeks later, a customer called. Their reports had been [wrong ever since](scenarios/13-faster-but-worse.md).

"I tested it," he said quietly. "I tried ten questions."

Maya didn't tell him off. She showed him the maths. Even with *twice* as many mistakes as before, ten questions will look perfect almost half the time.

He never tested with ten again.

## The one where he said no

A director called. "I read that running our own AI is ten times cheaper. Should we?"

A few months earlier, Arjun would have had the GPUs in a shopping cart before the call ended. This time he asked how much they used, and who would fix it at 3 a.m. Then he did the sums on the back of an envelope.

"[Don't](scenarios/14-api-or-own-gpus.md)," he said. "Not yet."

Maya didn't say anything. But she paid for lunch.

## The same question again

Another company. Another room. Another loud clock.

> "What happens when your app has 100,000 users at the same time?"

Arjun picked up the pen.

"Is that 100,000 people with the app open, or 100,000 waiting for an answer right now?"

The interviewer looked up.

"With the app open."

"Okay. Say they each send one message a minute. That's about 1,700 a second. If an answer takes ten seconds, that's about 17,000 being written at any moment. Just holding all those chats takes about 80 GPUs. But that's not the real problem..."

He drew a desk.

[**Read how he finished it →**](scenarios/02-hundred-thousand-users.md)

Did he get the job? This story won't tell you. But nobody in that room looked at the clock.

---

## Your turn

Arjun didn't get better by listening to Maya. He got better by guessing, being wrong, and finding out why.

So open any disaster above. Each one stops before the answer and asks what *you* would do. Write it down first. Then read on.

- Lost? Start with the [six questions](00-the-method.md) and the [helper at the desk](concepts/01-inside-one-call.md).
- A word you don't know? [Here they all are, in plain English](glossary.md).
- Feeling brave? [Answer these out loud](practice.md), then [try it on a real GPU](capstone.md).
- Want to go deeper? [Here's what to read next](reading-guide.md).

<sub>Arjun, Maya and their disasters are made up. The maths is real. The speeds and prices are guesses, and some results come from a [pretend server](labs/batching_sim.py) you can run on your own laptop. Each story tells you which is which.</sub>
