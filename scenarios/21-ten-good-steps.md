# Scenario 21: every step works, but the job fails

**The app:** an agent that plans a whole trip. Flights, hotel, taxi, all by itself.
**What you'll learn:** small mistakes multiply.

## What happened

Arjun tests every step. Finding flights: 95% right. Choosing a hotel: 95%. Everything is 95%. That's an A! But when people use the whole thing, about 4 trips in 10 come out wrong.

**Arjun's first answer:** "That's impossible. Every part works."

*Stop here. Where do the other 35% go?*

## Let's work it out

You know the game where a sentence gets whispered from ear to ear? Every child hears it *almost* right. By the tenth child, it's nonsense.

![With ten steps that are each 95% right, only about 60 of 100 trips come out right. With four steps, about 81 do.](../images/33-ten-good-steps.png)

**How much of a problem is it?** The trip needs ten steps, and every one has to be right:

```
0.95 × 0.95 × 0.95 ... ten times = 0.60
```

Six out of ten. (This assumes that mistakes happen on their own and nobody catches them. Real life differs a bit, but the lesson holds.)

**What runs out first?** Reliability, one small slice at a time.

**What's the cheapest fix?**

1. **Fewer steps.** With four steps instead of ten, you go from 60% to 81%, with the *same* AI. Does it need to choose a taxi company? Or can your code do that?
2. **Use normal code for normal things.** Adding up prices, checking dates. Code gets that right every time. Save the AI for the fuzzy parts.
3. **Check as you go.** After choosing flights: is the date right? Is it in the budget? Catching a mistake at step 2 is cheap. At step 10 it's a ruined holiday.
4. **Ask a human at the big moments.** Just before paying is a good one.
5. **Make each step better.** From 95% to 99% takes you from 60% to 90%. It's powerful, but it's usually the hardest option.

```mermaid
flowchart LR
    A["AI picks flights"] --> C1{"Code checks:<br/>dates? budget?"}
    C1 -->|"wrong"| A
    C1 -->|ok| B["AI picks hotel"]
    B --> C2{"Code checks:<br/>same city? same dates?"}
    C2 -->|"wrong"| B
    C2 -->|ok| H["You look it over<br/>and press Pay"]
```

**What do we give up?** An agent with a fixed path can't handle a very unusual trip. That's okay. Most trips aren't unusual.

**How will we know it worked?** Measure *finished trips that were right*, not steps. And write down which step failed first. It's usually the same one or two.

## If they keep asking

**"Why not have five agents that work together?"** Now they also have to pass messages without mixing them up. That's *more* steps. Start with one. Split it only when you can show it helps.

**"It has 60 tools and keeps choosing the wrong one."** So would you. Show it only the few it needs for this job, and give them clear names. If *you* can't tell two tools apart from their descriptions, neither can the AI.
