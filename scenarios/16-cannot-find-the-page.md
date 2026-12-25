# Scenario 16: the answer was there, but the bot couldn't find it

**The app:** a bot that answers questions about a company's 5,000 help pages.
**What you'll learn:** when the answer is bad, check what it was *given* before you blame the AI.

## What happened

Someone types, "How do I fix error E-4021?" There's a page with exactly that title. The bot says it can't find anything about it.

**Arjun's first answer:** "The AI isn't smart enough. Let's use a bigger one."

*Stop here. Is it the AI's fault?*

## Let's work it out

Imagine a brilliant doctor and a sleepy assistant. The assistant brings the wrong patient's file. Would a more brilliant doctor help?

![Searching by meaning brings similar pages but misses E-4021. Searching by exact words finds it. Using both, then picking the best few, works for both kinds of question.](../images/28-cannot-find-the-page.png)

**What are we really asking?** There are two steps here, and either one can fail. Step one: *find* the right page. Step two: *read* it and answer. Test them separately.

**How much of a problem is it?** Take 100 real questions. For each one, write down which page has the answer. Then see how often that page is in the top 5 results. Say it's 62 out of 100 (an example). Then for 38 questions the AI never even *saw* the answer. A bigger AI can't fix that.

**What runs out first?** The search. Here's why it missed. Most of these bots search by **meaning**. The page is turned into a list of numbers (an **embedding**), and pages with similar meaning get similar numbers. That's great for "my screen is black" finding "display problems". But E-4021 doesn't *mean* anything. It's just a code. To this kind of search, it looks a lot like E-4012.

**What's the cheapest fix?**

1. **Search both ways.** By meaning *and* by exact words. This is called **hybrid search**.
2. **Cut the pages up sensibly.** Long pages get cut into pieces, called **chunks**. If you cut in the middle of a list of steps, the question is in one piece and the answer is in another. Cut at headings, and put the page title on every piece.
3. **Pick again.** Get 50 rough results quickly, then use a slower, more careful model to choose the best 5. That's a **reranker**.
4. **Fix the question.** "And for the other one?" is impossible to search for. Turn it into a full question first, using the chat so far.

**What do we give up?** Each extra step takes a little time and money. So add them one at a time, and keep only the ones that move the number.

**How will we know it worked?** "Right page in the top 5" goes up from 62. Measure this *before* you look at the final answers.

## If they keep asking

**"Why not give it all 5,000 pages?"** They won't fit, or it'll be slow and expensive. And with too much to read, the AI can miss the one line that matters.

**"Why not send 50 results instead of 5?"** Same problem, smaller. More pages means more chances to include the right one, and more junk around it. Test it.
