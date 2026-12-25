# "We'd add more servers"

Arjun was having a great interview. Until this.

![Arjun in an interview. Asked what happens with 100,000 users, he says he'd add more servers. Asked what happens if the AI is the slow part, he has no answer.](images/01-interview.png)

He'd built five AI apps. People liked them. And he had just found out he had no idea what happens after you press Enter.

They said they'd be in touch. They weren't.

## The phone call

That night he called Maya. She keeps AI systems running for a living, which mostly means she gets woken up at 3 a.m.

"So what was the right answer? More *GPUs*?"

"How many?"

"...A lot?"

"You weren't wrong," said Maya. "You were *empty*."

![Before, Arjun hears a tummy ache and shouts surgery. Maya asks six questions first.](images/02-surgery.png)

"[Six questions](00-the-method.md). Every time. Now picture a helper at a desk."

## The helper at the desk

![A robot helper at a desk. A big rulebook is the AI model, a pile of yellow notes is the chat, and the desk is the GPU memory.](images/03-desk.png)

"It reads the *whole* rulebook for *every* word?" said Arjun. "That's insane."

"That's Tuesday," said Maya. "And it has two jobs. Don't mix them up."

![Reading takes in all the words at once. Writing goes one word at a time.](images/04-read-write.png)

Arjun stared at the desk. The rulebook. The notes. The edge.

"So... what happens when the desk is full?"

Maya smiled. "*Now* you're asking good questions. Friends call me when things break. Come along."

## The disasters

### 1. The app that worked until people used it

The first disaster was his own. His study app got shared in a big student group. By evening, everyone was getting errors.

![300 students try to get through a door that only lets in 83 a minute.](images/05-too-many-students.png)

He told the app to just keep trying. That made it worse. *You can run out of AI without owning any*, he wrote in his notebook.

[**What would you do? →**](scenarios/01-api-rate-limits.md)

### 2. The frozen chat

"It stops in the middle of a sentence!" people said. "It's their Wi-Fi," said Arjun.

It wasn't.

![Before, a long document freezes someone's chat for up to 3.6 seconds. After, the document is read in small bites between words.](images/07-freeze.png)

[**There was a second problem hiding behind it →**](scenarios/03-long-documents-freeze-chat.md)

### 3. Fine at lunch, broken by nine

Same app. Same number of people. So what changed?

![At lunch 426 chats fit on the desk. By 9 p.m. the notes have piled up and only 21 fit.](images/09-desk-fills.png)

The fix was to let *fewer* people in at once. Everything got faster. Arjun made Maya explain that twice.

[**So can she explain it to you →**](scenarios/04-memory-runs-out.md)

### 4. The bot that re-read its manual

6,000 tokens of instructions. Read again for every single reply. All because of one line.

![With the clock at the top of the prompt, the manual is read again every time. With the clock at the bottom, it is already read.](images/10-clock-on-top.png)

They moved the line. That was the whole fix.

[**Why did that work? →**](scenarios/05-agent-with-a-huge-prompt.md)

### 5. GOAL!

A football app. Someone scores. Everyone asks "what happened?" at once. "Turn on more servers!" said Arjun.

![A new server takes about three minutes to be ready, but the rush lasts 20 seconds.](images/12-too-late.png)

So they did something that felt rude. They turned people away.

![Letting everyone in makes 160 people happy. Keeping the line short makes 400 happy.](images/11-goal.png)

"That feels wrong," he said.

"It *feels* rude," said Maya. "It isn't wrong."

[**And there was an even better fix →**](scenarios/06-traffic-spike.md)

### 6. The sofa

He squeezed a giant AI onto two GPUs and was very proud. Then the fifth person logged in.

![The full-size model fills the room and leaves space for 4 people. The half-size model leaves space for 111.](images/13-sofa.png)

[**How do you choose? →**](scenarios/07-model-does-not-fit.md)

### 7. Ten million tickets by morning

He used his chat setup. By morning it was 9% done. Then it crashed, and started again from zero.

![A taxi goes now and goes fast because someone is waiting. A cargo ship is filled right up because nobody is.](images/14-taxi-ship.png)

[**When nobody's waiting, the rules flip →**](scenarios/08-overnight-batch.md)

### 8. "Hello? Are you there?"

He called a phone assistant and asked for Tuesday. Then he listened to nothing.

![One step after another gives four seconds of silence. Overlapping the steps gives about one second.](images/15-silence.png)

[**No new GPU needed →**](scenarios/09-voice-assistant.md)

### 9. The bill

The bill doubled. The number of users didn't. Finance was not smiling.

![An AI agent sends everything again at each of 10 steps: 85,000 tokens for one question, instead of 4,000.](images/16-snowball.png)

[**Where did the money go? →**](scenarios/10-bill-doubled.md)

### 10. The number that lies

The screen said **GPU: 100%**. For the first time in his life, Arjun did *not* say "buy more GPUs".

![A bus with one passenger and a full bus both show GPU 100%.](images/17-bus-100.png)

[**Five patients. Can you diagnose them? →**](scenarios/11-gpu-at-100-percent.md)

### 11. The bad night

One server out of ten broke. Just one. Four minutes later, all ten were down.

"But we still had nine," said Arjun, at 3 a.m., in his socks.

![Ten people carry a table. One lets go, the other nine strain, then everyone drops it.](images/18-table.png)

He got it straight away. He wished he hadn't.

[**How to stop the fall →**](scenarios/12-one-server-dies.md)

### 12. The one that was his fault

He made an app twice as fast. Everyone cheered. Someone brought cake.

Three weeks later a customer called. Their reports had been wrong ever since.

"I tested it," he said quietly. "I tried ten."

![Ten questions all look fine. Three hundred questions show 24 wrong answers.](images/19-ten-questions.png)

Maya didn't tell him off. She just showed him this picture. He never tested with ten again.

[**How to catch it in time →**](scenarios/13-faster-but-worse.md)

### 13. The one where he said no

A director called. "I read that running our own AI is ten times cheaper."

A few months earlier, Arjun would have had the GPUs in a shopping cart before the call ended.

![Using the API costs $5,000 a month. Running it yourself costs $8,650, because you also pay a person.](images/20-scales.png)

"Don't," he said. "Not yet."

Maya didn't say anything. But she paid for lunch.

[**When does the answer change? →**](scenarios/14-api-or-own-gpus.md)

## The same question again

Another company. Another room. Another loud clock.

> "What happens when your app has 100,000 users at the same time?"

"Is that 100,000 people with the app open," said Arjun, "or 100,000 waiting for an answer right now?"

The interviewer looked up.

"With the app open."

Arjun picked up the pen.

![Arjun at a whiteboard: 79 GPUs to hold the chats, 334 to do the work, and 159 once you stop re-reading the same text.](images/21-answer.png)

[**Read his full answer →**](scenarios/02-hundred-thousand-users.md)

Did he get the job? This story won't tell you. But nobody in that room looked at the clock.

---

## Your turn

Arjun didn't get better by listening to Maya. He got better by guessing, being wrong, and finding out why.

Every disaster stops before the answer and asks what *you* would do. Write it down first. Then read on.

- **Start here:** [the six questions](00-the-method.md), then [what happens when you press Enter](concepts/01-inside-one-call.md)
- **A word you don't know?** [All of them, in plain English](glossary.md)
- **Feeling brave?** [Answer these out loud](practice.md), then [try it on a real GPU](capstone.md)
- **Want more?** [What to read next](reading-guide.md)

<sub>Arjun, Maya and their disasters are made up. The maths is real. Speeds and prices are guesses, and some results come from a [pretend server](labs/batching_sim.py) you can run on your laptop. Each story tells you which is which.</sub>
