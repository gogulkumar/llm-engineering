# Scenario 12: one server dies and takes the rest with it

**The app:** a customer assistant running on 10 servers.
**What you'll learn:** the small failure isn't what gets you. The panic after it does.

## What happened

One of ten servers breaks. That's only 10%, so it should be fine. Four minutes later, all ten are down.

**Arjun's first answer:** "But we still had nine!"

*Stop here. How do you lose all nine?*

## Let's work it out

![Ten people carry a table. One lets go, the other nine strain, then everyone drops it.](../images/18-table.png)

Ten people are carrying a heavy table. One lets go. The other nine take more weight. Another one slips. Then another...

**What are we really asking?** How busy were they *before*? 85%.

**How much work is it?**

```
10 servers, 85% busy → 9 servers, 94% busy
```

That sounds okay. But remember [how queues work](../concepts/06-queues-and-latency.md). Going from 85% to 94% makes the wait about **three times longer**.

Now answers are slow. Apps get tired of waiting and ask again. If just 1 in 5 asks again, that's `94% × 1.2 = 113%`. More work than they can do. From here, it only gets worse.

**What runs out first?** Breathing room. And then it feeds itself:

```mermaid
flowchart LR
    A["One server dies"] --> B["The others<br/>get busier"]
    B --> C["Answers<br/>get slower"]
    C --> D["Apps give up<br/>and ask again"]
    D --> B
    A --> F["Its saved notes<br/>are gone too"]
    F --> B
```

See the "saved notes" part? That's special to AI servers. The dead server had notes on people's chats. Those people now land on another server, which has to read their whole chat from the start. More work, at the worst time.

**What's the cheapest fix?** Break the circle, in as many places as you can:
1. **Leave room for one to die.** To stay under 80% with nine servers, run at 72% with ten.
2. **Don't retry like crazy.** A few tries, with random waits.
3. **Keep lines short**, and say no early.
4. **Stop writing** for people who already gave up.
5. **Check health properly.** A server can say "I'm fine!" while its GPU is stuck. So ask it to write one real word. But be patient: a *busy* server is slow, not dead. If you remove it for being slow, you've just made this exact disaster happen.
6. **Bring it back gently.** It has no notes yet, so start it with a few people.

**What do we give up?** Money. Running at 72% instead of 85% takes about 18% more servers. That's the price of sleeping at night.

**How will we know it worked?** Turn one off on purpose while testing. If you've never tried it, you're only hoping.

## If they keep asking

**"What about answers that were half written?"** The notes are gone. Start again, or give the half answer to another server and let it carry on. And be careful: if the AI was booking something, make sure "again" doesn't book it twice.

**"What if each 'server' is 8 GPUs working as a team?"** Then one broken GPU stops all 8. Bigger teams, bigger holes. Keep more spare.
