# Scenario 17: the right answer, from last year

**The app:** a staff bot that knows all the company rules.
**What you'll learn:** a bot is only as up to date as its last copy.

## What happened

The rule changed in March: now you must book holidays *four* weeks ahead, not two. In May, the bot is still telling everyone two. It even shows a link. The link goes to the new page, which says four.

**Arjun's first answer:** "But the page is updated! The AI must be confused."

*Stop here. How can the page and the bot disagree?*

## Let's work it out

![The website was updated in March, but the bot reads its own copy from January.](../images/29-old-answer.png)

**What are we really asking?** Where does the bot read from? Not the website. Long ago, someone copied all the pages into the bot's own search system. The website moved on. The copy didn't. It's like using a printed map after they built a new road.

**How much of a problem is it?** Compare the dates. How many pages have changed since they were copied? And are there *old versions* still sitting there next to the new ones? If both are in there, the bot may pick either.

**What runs out first?** Freshness.

**What's the cheapest fix?**

```mermaid
flowchart LR
    W["A page changes"] --> U["Update the bot's copy<br/>of that page"]
    X["A page is deleted"] --> R["Remove it from<br/>the bot's copy too"]
    U & R --> I[("The bot's copy")]
    N["Every night: compare<br/>everything, fix gaps"] --> I
```

1. **Update when something changes.** When a page is saved, copy it again. Only that page, so it's cheap.
2. **Delete too.** Everybody remembers to add new pages. Everybody forgets to remove old ones.
3. **Check every night.** Compare the two lists and fix whatever slipped through.
4. **Keep the date on every piece.** Then the bot can say "as of March 3", and prefer newer pages.
5. **Don't copy things that change all the time.** Stock, prices, how many days off you have left. Ask the live system instead.

**What do we give up?** A bit more machinery to look after. If once a night is good enough, start there.

**How will we know it worked?** Track the age of the oldest out-of-date page. Then test it for real: change a page and time how long until the bot knows.

## If they keep asking

**"What if two pages disagree, and both are current?"** Then your *company* disagrees with itself, and the bot just found out. Show both, and tell the person who owns the pages. Don't let the AI pick a winner quietly.

**"We also save finished answers to go faster."** Then those go stale too. When a page changes, throw away the saved answers that used it.
