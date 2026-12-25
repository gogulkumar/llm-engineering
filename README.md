# "We'd add more servers"

Arjun was having a great interview. Until this.

![Arjun in an interview. Asked what happens with 100,000 users, he says he'd add more servers. Asked what happens if the AI is the slow part, he has no answer.](images/01-interview.png)

Look at his answer again. "More servers" isn't *wrong*. Sometimes you really do need more. But how many? What would they do? What if they don't help? He couldn't say, and the interviewer could tell.

He'd built five AI apps. People liked them. And he had just found out he had no idea what happens after you press Enter.

They said they'd be in touch. They weren't.

## The phone call

That night he called Maya. She keeps AI systems running for a living, which mostly means she gets woken up at 3 a.m.

"So what was the right answer? More *GPUs*?"

"How many?"

"...A lot?"

"You weren't wrong," said Maya. "You were *empty*."

![Before, Arjun hears a tummy ache and shouts surgery. Maya asks six questions first.](images/02-surgery.png)

"Imagine a doctor who hears 'my tummy hurts' and picks up a knife," she said. "That was you. A good doctor asks first. Where does it hurt? Since when? What did you eat?"

It's the same with a slow app. First find out what's really being asked. Then count: how many people, how many words, how many seconds? Then find the one thing that runs out first. *Then* you're allowed to talk about fixing it. And you start with the cheapest fix, not the most exciting one.

"[Six questions](00-the-method.md). Every time. Now picture a helper at a desk."

## The helper at the desk

![A robot helper at a desk. A big rulebook is the AI model, a pile of yellow notes is the chat, and the desk is the GPU memory.](images/03-desk.png)

"This is all you need to remember," said Maya.

**The rulebook** is the AI model. It's huge, it takes up a big part of the desk, and it never changes.

**The yellow notes** are what the helper writes down about your chat. Without them, it would have to read your whole conversation again for every word it writes. In interviews they call these notes the **KV cache**. The longer you chat, the bigger the pile gets.

**The desk** is the GPU's memory. When it's full, it's full. You can't stretch it.

So the question isn't only "does the rulebook fit?" It's "how much desk is *left* for people's notes?" That leftover space decides how many people you can help at once.

"It reads the *whole* rulebook for *every* word?" said Arjun. "That's insane."

"That's Tuesday," said Maya. "And it has two jobs. Don't mix them up."

![Reading takes in all the words at once. Writing goes one word at a time.](images/04-read-write.png)

Reading is quick, because the helper can look at all your words together. Writing is slow, because word ten depends on word nine. You can't skip ahead.

That's why "the AI is slow" is never enough to go on. **Slow to start?** That's a reading problem, or a long line. **Slow once it's going?** That's a writing problem. They have different causes and different fixes, and people mix them up all the time.

Arjun stared at the desk. The rulebook. The notes. The edge.

"So... what happens when the desk is full?"

Maya smiled. "*Now* you're asking good questions. Friends call me when things break. Come along."

## The disasters

### 1. The app that worked until people used it

The first disaster was his own. His study app got shared in a big student group. By evening, everyone was getting errors.

![300 students try to get through a door that only lets in 83 a minute.](images/05-too-many-students.png)

Here's what was going on. AI companies limit how much text you can send each minute. Arjun's limit was 500,000 tokens. (A token is a piece of a word.) And his app was sending a *whole textbook chapter* with every question, about 6,000 tokens each time. So only 83 questions a minute could get through, and 300 students were asking.

More servers wouldn't help. The door would still be the same size.

He told the app to just keep trying. That made it worse. It's like calling someone who just said "I'm busy", three more times in a row.

What worked was carrying less through the door: send only the useful part of the chapter, and let a smaller AI take the easy questions.

*You can run out of AI without owning any*, he wrote in his notebook.

[**Do the sums with him →**](scenarios/01-api-rate-limits.md)

### 2. The frozen chat

"It stops in the middle of a sentence!" people said. "It's their Wi-Fi," said Arjun.

It wasn't.

![Before, a long document freezes someone's chat for up to 3.6 seconds. After, the document is read in small bites between words.](images/07-freeze.png)

Everyone shares one helper. When somebody uploaded a 15,000-token document, the helper put down its pen and read the whole thing. Until it finished, nobody else got a single word. That was the freeze.

The fix is what any good waiter does. Don't disappear into one big order. Read a bit of the document, give everyone their next word, read a bit more, give everyone another word. The document takes slightly longer. Nobody else notices it's there.

Why didn't Arjun see it in his own tests? He was testing alone. There was nobody around to upload a document.

[**There was a second problem hiding behind it →**](scenarios/03-long-documents-freeze-chat.md)

### 3. Fine at lunch, broken by nine

Same app. Same number of people. So what changed?

![At lunch 426 chats fit on the desk. By 9 p.m. the notes have piled up and only 21 fit.](images/09-desk-fills.png)

People had been *talking* all day. At lunch a chat was short, so its pile of notes was small. By nine, each person had twenty times more notes. Same people, same desk, no room.

And when the desk is full, the helper has to throw someone's notes away. Later it reads that person's whole chat again to get them back. So now it's slow *and* doing the same work twice.

The fix was to let *fewer* people in at once. Everything got faster, because the helper stopped throwing notes away and starting over. Arjun made Maya explain that twice.

It didn't fix everything. One helper still had too much to do. But at least it had stopped wasting its time.

[**So can she explain it to you →**](scenarios/04-memory-runs-out.md)

### 4. The bot that re-read its manual

6,000 tokens of instructions. Read again for every single reply. All because of one line.

![With the clock at the top of the prompt, the manual is read again every time. With the clock at the bottom, it is already read.](images/10-clock-on-top.png)

The helper can keep its notes on the manual and use them again for the next person. That's a huge saving. But there's one strict rule: **the beginning has to be exactly the same**. As soon as something is different, everything after it has to be read again.

And the very first line was the time. 14:03:22. Then 14:03:23. Different every time, so the manual underneath never counted as "already read".

They moved the line to the bottom. That was the whole fix. No new GPU, no new model. Arjun went home and checked the top of every prompt he had ever written.

[**Why did that work? →**](scenarios/05-agent-with-a-huge-prompt.md)

### 5. GOAL!

A football app. Someone scores. Everyone asks "what happened?" at once. "Turn on more servers!" said Arjun.

![A new server takes about three minutes to be ready, but the rush lasts 20 seconds.](images/12-too-late.png)

It sounds so sensible. Busy? Add a server! But a new server has to be found, switched on, and then load that giant rulebook. That takes minutes. The rush was over in twenty seconds. It's like hiring more waiters when the guests are already going home.

So they did something that felt rude. They turned people away.

![Letting everyone in makes 160 people happy. Keeping the line short makes 400 happy.](images/11-goal.png)

How can sending people away make *more* people happy? Think about the line. If everyone gets in, everyone waits. By the time the helper reaches you, you've given up and gone. It writes your answer anyway, for nobody. Then the next one, for nobody.

Keep the line short, and the people in it get their answer while they still care. The others hear "try again in a few seconds" straight away, instead of staring at a spinning circle.

"That feels wrong," he said.

"It *feels* rude," said Maya. "It isn't wrong."

[**And there was an even better fix, with no GPUs at all →**](scenarios/06-traffic-spike.md)

### 6. The sofa

He squeezed a giant AI onto two GPUs and was very proud. Then the fifth person logged in.

![The full-size model fills the room and leaves space for 4 people. The half-size model leaves space for 111.](images/13-sofa.png)

The AI was 141 GB. His two GPUs had 160 GB. "It fits!" he said. And it did, just like a sofa that touches both walls. But every person who uses it needs space for their notes too, and there was almost none left. Four people, and the room was full.

So they used a smaller version of the same AI, with its numbers rounded off a little. It takes half the space. Now 111 people fit in the same room.

There's a catch, of course. Rounding can make the answers a bit worse. So before switching, they tested it on real contracts.

[**How do you choose? →**](scenarios/07-model-does-not-fit.md)

### 7. Ten million tickets by morning

He used his chat setup. By morning it was 9% done. Then it crashed, and started again from zero.

![A taxi goes now and goes fast because someone is waiting. A cargo ship is filled right up because nobody is.](images/14-taxi-ship.png)

In a chat, someone is sitting there waiting, so every second counts. It's a taxi. You go now, even with one passenger.

But nobody was waiting for ticket number 4,216. They only needed *all* of them by 8 a.m. That's a cargo ship. Fill it to the top, and don't worry if one box takes hours.

Arjun had sent ten million taxis. And he hadn't saved his work along the way, so one crash threw everything out.

[**When nobody's waiting, the rules flip →**](scenarios/08-overnight-batch.md)

### 8. "Hello? Are you there?"

He called a phone assistant and asked for Tuesday. Then he listened to nothing.

![One step after another gives four seconds of silence. Overlapping the steps gives about one second.](images/15-silence.png)

Look at the big red block. The AI was writing its *entire* answer before anyone said a word. People don't talk like that. You say "Sure, Tuesday..." while you're still looking at the calendar.

So they let it start speaking after the first few words, and write the rest while it talks. The AI wasn't any faster at writing. The caller just stopped having to wait for the end.

[**No new GPU needed →**](scenarios/09-voice-assistant.md)

### 9. The bill

The bill doubled. The number of users didn't. Finance was not smiling.

![An AI agent sends everything again at each of 10 steps: 85,000 tokens for one question, instead of 4,000.](images/16-snowball.png)

The app had become an "agent", which means it takes several steps by itself before answering. Clever! But at every step it sent *everything so far, all over again*. Imagine telling a friend a story, and going back to "once upon a time" each time you want to add a sentence.

Only a few people used the agent. That was enough to double the bill.

Arjun's first idea was a cheaper AI for everyone. That would have made all the answers worse, to fix a problem in a small corner.

[**Where did the money go? →**](scenarios/10-bill-doubled.md)

### 10. The number that lies

The screen said **GPU: 100%**. For the first time in his life, Arjun did *not* say "buy more GPUs".

![A bus with one passenger and a full bus both show GPU 100%.](images/17-bus-100.png)

That number doesn't mean "full". It usually just means "something was running". A bus with its engine on is *in use*, even with one passenger.

So Maya taught him what to look at instead. Is there a line? Is the desk full? Is it slow to start, or slow once it's going? Does it only feel slow on the customer's side? Each answer points to a different problem, and for some of them a new GPU would change nothing.

[**Five patients. Can you diagnose them? →**](scenarios/11-gpu-at-100-percent.md)

### 11. The bad night

One server out of ten broke. Just one. Four minutes later, all ten were down.

"But we still had nine," said Arjun, at 3 a.m., in his socks.

![Ten people carry a table. One lets go, the other nine strain, then everyone drops it.](images/18-table.png)

When one server went, the other nine had to carry its share. They went from 85% busy to 94%. That sounds okay, but a nearly full system gets slow very suddenly, just like a motorway.

So answers got slow. Apps got tired of waiting and *asked again*. Now there was even more work. That made things slower, so more apps asked again...

The broken server didn't take the others down. **The panic did.**

He got it straight away. He wished he hadn't.

[**How to stop the fall →**](scenarios/12-one-server-dies.md)

### 12. The one that was his fault

He made an app twice as fast. Everyone cheered. Someone brought cake.

Three weeks later a customer called. Their reports had been wrong ever since.

"I tested it," he said quietly. "I tried ten."

![Ten questions all look fine. Three hundred questions show 24 wrong answers.](images/19-ten-questions.png)

The new version got 8 answers wrong in every 100. The old one got 4. Twice as bad! But if you only ask ten questions, there's a 43% chance that you won't see a single mistake. That's nearly a coin flip.

Speed is easy to see. Everyone claps. Wrong answers are quiet. They just sit in somebody's report for three weeks.

Maya didn't tell him off. She just showed him this picture. He never tested with ten again.

[**How to catch it in time →**](scenarios/13-faster-but-worse.md)

### 13. The one where he said no

A director called. "I read that running our own AI is ten times cheaper."

A few months earlier, Arjun would have had the GPUs in a shopping cart before the call ended.

![Using the API costs $5,000 a month. Running it yourself costs $8,650, because you also pay a person.](images/20-scales.png)

This time he asked questions. How much do you use? Who will fix it at 3 a.m.? Then he did the sums on the back of an envelope.

The GPUs alone were cheaper than the bill they had. That's where most articles stop. But somebody has to look after those GPUs, and that person costs more than the machines. It's like buying a car because taxis are expensive, and forgetting insurance, parking and repairs.

"Don't," he said. "Not yet."

Maya didn't say anything. But she paid for lunch.

[**When does the answer change? →**](scenarios/14-api-or-own-gpus.md)

## Then the phone rang again

Arjun thought he was done. He knew about desks, notes and long lines. He could make an AI *fast*.

Then a shop called. Their bot was very fast. It was also lying to customers.

"Ah," said Maya. "That's the other half of the job. Making it fast is one thing. Making it *right*, *safe* and *useful*? Get a second notebook."

### When the AI gets it wrong

A customer asked the shop's bot about returns. It answered with great confidence. The rule it quoted didn't exist.

![A bot answering from memory guesses 90 days. A bot answering from the shop's own page quotes the real rule, or says it doesn't know.](images/27-makes-things-up.png)

The bot wasn't being bad. It was taking a memory test, and nobody had told it that "I don't know" was allowed. So they gave it the shop's own pages to look at first. An open-book exam.

- [**The bot that made up a refund policy**](scenarios/15-makes-things-up.md). It sounded so sure.
- [**The answer was there, but it couldn't find it**](scenarios/16-cannot-find-the-page.md). A brilliant doctor with a sleepy assistant.
- [**The right answer, from last year**](scenarios/17-old-answer.md). The website moved on. The bot's copy didn't.
- [**The table that turned into soup**](scenarios/33-scanned-table.md). "This AI can't even read!" Had anyone looked at what they gave it?
- [**It forgot the allergy**](scenarios/26-forgot-the-allergy.md). "How about a lovely peanut sauce?"
- [**Great in English, bad in Tamil**](scenarios/27-not-in-my-language.md). "It works" often means "it works in English".

### When the AI does something it shouldn't

An email arrived with one secret line at the bottom. It wasn't written for the person. It was written for their *AI*.

![An assistant that can read private files, reads messages from strangers and can send things out is dangerous. Take away any one of the three and the theft fails.](images/31-email-gives-orders.png)

This one kept Arjun awake. To an AI, your words and a stranger's words are all just text. You can't fix that by asking it nicely to be careful. You fix it by making sure that, even when it's fooled, nothing terrible *can* happen.

- [**The email that gave the AI orders**](scenarios/19-email-gives-orders.md). Tiny white letters on a white background.
- [**The bot told everyone the boss's salary**](scenarios/18-boss-salary.md). "Please don't tell" is not a lock.
- [**The agent that refunded twice**](scenarios/20-refunded-twice.md). Forty times in one week.
- [**The diary nobody meant to keep**](scenarios/29-secrets-in-the-logs.md). Two million private chats in a forgotten folder.

### When everything works, except the whole thing

"Every step is 95% right!" said a team. "That's an A!" So why was 4 in every 10 trips a mess?

![With ten steps that are each 95% right, only about 60 of 100 trips come out right. With four steps, about 81 do.](images/33-ten-good-steps.png)

It's the whispering game. Every child hears it *almost* right, and by the tenth child it's nonsense. They didn't need a smarter AI. They needed fewer steps.

- [**Every step works, but the job fails**](scenarios/21-ten-good-steps.md). Small mistakes multiply.
- [**The fix that broke five other things**](scenarios/22-fix-broke-five.md). He only changed one line.
- [**The AI judge that loves long answers**](scenarios/23-judge-loves-long.md). The scores went up. The customers left.
- [**"Sure! Here's your data:"**](scenarios/24-broken-json.md). Four friendly words that stopped everything at 2 a.m.
- [**We didn't change anything!**](scenarios/28-changed-overnight.md). Someone did.

### When it costs too much, or nobody wants it

200 customers. Each one wanted an AI that sounded like *them*. Arjun did the sum and had to sit down.

![200 full copies of the model need about 67 GPUs. One shared model with 200 small add-ons can fit on one.](images/43-two-hundred-models.png)

"An actor plays 200 roles," said Maya. "Do you hire 200 actors?"

- [**200 customers, 200 models?**](scenarios/31-two-hundred-models.md) Or one actor and 200 hats.
- [**"Let's train our own!"**](scenarios/25-lets-fine-tune.md) Two months of work. Wrong interest rates, but *lovely* tone.
- [**It thinks for a minute to say "yes"**](scenarios/32-thinks-too-long.md). You ask the time, and they take out a whiteboard.
- [**The first person every morning waits three minutes**](scenarios/30-first-person-waits.md). A pizza and a cold oven.
- [**Everyone clapped, nobody used it**](scenarios/34-nobody-uses-it.md). The saddest one of all.

By the end, the second notebook was fuller than the first.

## The same question again

Another company. Another room. Another loud clock.

> "What happens when your app has 100,000 users at the same time?"

"Is that 100,000 people with the app open," said Arjun, "or 100,000 waiting for an answer right now?"

The interviewer looked up.

"With the app open."

Arjun picked up the pen.

![Arjun at a whiteboard: 79 GPUs to hold the chats, 334 to do the work, and 159 once you stop re-reading the same text.](images/21-answer.png)

"If each person sends one message a minute, that's about 1,700 a second," he said. "To hold all those chats on the desk, I need about 79 GPUs."

He tapped the small yellow block. "A few months ago I'd have stopped here. But holding the chats isn't the same as *doing the work*." He drew the big red one. "Reading and writing all of it takes more like 334. That's my guess at the speed, so I'd test one GPU first."

"So you'd buy 334?"

"No. Most of that work is reading things we've already read. If we keep those notes, it drops to about 159." He drew the green block. "And I'd want some spare, for a bad night."

Then, without being asked, he told them what could go wrong with his plan.

[**Read his full answer →**](scenarios/02-hundred-thousand-users.md)

Did he get the job? This story won't tell you. But nobody in that room looked at the clock.

---

## Your turn

Arjun didn't get better by listening to Maya. He got better by guessing, being wrong, and finding out why.

You now know how each story ends. But could you explain it, with numbers, to someone who keeps asking "why"? Click into any disaster and try. Write your own answer first, then read on.

- **Start here:** [the six questions](00-the-method.md), then [what happens when you press Enter](concepts/01-inside-one-call.md)
- **A word you don't know?** [All of them, in plain English](glossary.md)
- **Feeling brave?** [Answer these out loud](practice.md), then [try it on a real GPU](capstone.md)
- **Want more?** [What to read next](reading-guide.md)

<sub>Arjun, Maya and their disasters are made up. The maths is real. Speeds and prices are guesses, and some results come from a [pretend server](labs/batching_sim.py) you can run on your laptop. Each story tells you which is which.</sub>
