# Scenario 14: should we run our own model?

**The company:** growing, and paying $5,000 a month for AI.
**What you'll learn:** sometimes the smartest thing to build is nothing.

## What happened

A director reads online that running your own model is "10 times cheaper". And Arjun, who has just learned all of this, *really* wants to do it.

**Arjun's first answer:** "Yes! Get me GPUs!"

*Stop here. What would you tell the director?*

## Let's work it out

![Using the API costs $5,000 a month. Running it yourself costs $8,650, because you also pay a person.](../images/20-scales.png)

It's like taking taxis or buying a car. The car looks cheaper per trip. Then you remember insurance, parking and repairs. And if you only drive twice a week...

**What are we really asking?** *Why* do you want to switch? Money? Privacy? Speed? Or because it sounds fun? Be honest, because each reason has a different answer.

**How much work is it?** (All prices here are made up. Put in today's real ones.)

```
Using the API:
  $0.50 for a million tokens, so $5,000 buys 10 billion tokens a month

Running it yourself:
  2 GPUs, so one can break          $3,650 a month
  Part of an engineer's time        $5,000 a month
  Total                             $8,650 a month

It only pays off above 17.3 billion tokens a month.
```

They're at 10 billion. **The API is cheaper.** And look at that second line: the *person* costs more than the GPUs. Articles that say "10 times cheaper" usually forget the person.

**What runs out first?** Work to do! Those two GPUs could handle about 52 billion tokens. With 10 billion, they'd be bored 80% of the time, and you'd still pay for every hour.

**So what do we do?**

```mermaid
flowchart TD
    A{"Are we not allowed to send<br/>our data to another company?"} -->|"not allowed"| P["Private cloud version,<br/>or run it yourself"]
    A -->|"allowed"| B{"Is a free model<br/>good enough for us?"}
    B -->|no| API["Stay with the API"]
    B -->|yes| C{"Do we have lots of work,<br/>all day long?"}
    C -->|no| API2["Stay with the API<br/>and waste less"]
    C -->|yes| D{"Who fixes it<br/>at 3 a.m.?"}
    D -->|"nobody"| H["Pay someone to<br/>run it for you"]
    D -->|"we have people"| S["Run it yourself,<br/>use the API for busy times"]
```

For them: stay with the API, and cut the waste first ([Scenario 10](10-bill-doubled.md)). Build the app so that switching later is easy. Look again when they've grown.

**What do we give up?** They depend on someone else's prices and rules, and a model can be retired. So keep a set of test questions ready. Then they can switch any time without fear.

**How will we know?** Before moving everything, rent *one* GPU for *one* week and send it a copy of the real questions. Compare the answers, the speed, and the cost of each good answer.

## If they keep asking

**"What if they grow ten times?"** Now it's 100 billion tokens, and running it yourself deserves a serious look. They'd need maybe 6 GPUs or more, and more of that engineer's time.

**"Isn't 'stay with the API' a weak answer in an interview about running AI?"** It's a strong one. Anyone can say "buy GPUs". The person who knows when *not* to is the one you trust with the money.
