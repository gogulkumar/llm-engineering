# Scenario 23: the AI judge that loves long answers

**The app:** any app where one AI marks another AI's answers.
**What you'll learn:** test the judge before you trust the score.

## What happened

Reading thousands of answers takes forever. So Arjun asks an AI to score them from 1 to 10. Clever! Scores climb every week: 7.1, 7.8, 8.6. The team celebrates.

Meanwhile, customers are getting *less* happy.

**Arjun's first answer:** "Customers are just hard to please."

*Stop here. Who's wrong, the customers or the judge?*

## Let's work it out

![The AI judge gives a long, waffling answer 9 and a short correct one 6. The customer prefers the short one.](../images/35-judge-loves-long.png)

**What are we really asking?** Has anyone checked the judge? They looked at the answers with the highest scores. They were all *long*. The team had slowly taught their app to waffle, because the judge liked it.

AI judges have habits, like people do. The best-known ones:

- They often like **longer** answers.
- When comparing two, they may lean towards the one they see **first** (or last).
- They can prefer answers that sound **like their own writing**.
- They can be impressed by a **confident** wrong answer.

**What runs out first?** Honest feedback.

**What's the cheapest fix?**

1. **Check the judge against people.** Have two people mark 100 answers. How often does the AI judge agree with them? If the two people don't even agree with *each other*, your rules are too vague. Fix those first.
2. **Ask small yes-or-no questions.** Not "how good is this, from 1 to 10?" but "Does it answer the question?" "Is the price correct?" Yes or no is much harder to waffle past.
3. **Give it the right answer** to compare with, whenever you have one.
4. **Swap the order.** When comparing A and B, ask again with B first. If the winner changes, call it a draw.
5. **Don't use a judge when code can check.** "Is it under 100 words?" Just count.

**What do we give up?** Somebody has to mark those 100 answers by hand. It's boring. It's also the most useful afternoon you'll spend, because you'll finally *read* what your app says.

**How will we know it worked?** The judge's score and the customers' happiness go up and down *together*. Check again every month or so, and whenever you change the judge.

## If they keep asking

**"Can an AI judge itself?"** It can catch some slips. But it often misses the same mistakes it makes. A different model is better, and people are better still.

**"Is it worth it at all, then?"** Yes! A checked judge can look at thousands of answers overnight. An *unchecked* judge just gives you a nice-looking number.
