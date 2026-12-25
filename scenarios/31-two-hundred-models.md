# Scenario 31: 200 customers, 200 models?

**The app:** it writes marketing emails. Every customer wants it to sound like *them*.
**What you'll learn:** you can share one big thing and change a small part.

## What happened

It works! Arjun trained a special model for one customer, and they love it. Now 200 customers want one. Each model needs 16 GB. He does the sum and has to sit down.

**Arjun's first answer:** "Each customer needs their own GPU."

*Stop here. Do they really?*

## Let's work it out

An actor plays 200 roles. Do you hire 200 actors? You hire one, and buy 200 hats.

![200 full copies of the model need about 67 GPUs. One shared model with 200 small add-ons can fit on one.](../images/43-two-hundred-models.png)

**How much work is it?**

```
200 models × 16 GB = 3,200 GB
Maybe 3 on each 80 GB GPU, leaving some room for people's chats
→ about 67 GPUs
```

And most of them would be asleep. How often does one customer write emails? Ten minutes a day?

**What runs out first?** Memory, filled with 200 *almost identical* rulebooks. When you train a model on one customer's emails, only a little really needs to change.

**What's the cheapest fix?** Keep **one** big rulebook, and give each customer a thin booklet of changes. This is called **LoRA**. A booklet might be about 0.1 GB (it depends on the settings).

```
One shared model:      16 GB
200 booklets × 0.1 GB: 20 GB
Total:                 36 GB → fits on one GPU, with room for chats
```

Even better: different customers can be served *in the same batch*, each with their own booklet. vLLM and other servers can do this. And booklets that nobody's using can wait on the disk.

But hold on. Go back one step and ask the [Scenario 25](25-lets-fine-tune.md) question: does each customer need *training* at all? Maybe five of their best emails in the prompt gets you most of the way. Then there are **zero** booklets to look after. Try that first.

**What do we give up?** A booklet can't change as much as fully training a model. For *tone*, that's plenty. It also runs a little slower. And all the booklets belong to that one rulebook: change the model, and you have to make all 200 again.

**How will we know it worked?** Mix up emails from three customers, with no names on them. Can the customers pick out their own? If not, the training did nothing.

## If they keep asking

**"One GPU for all 200? What if everyone writes at once?"** One GPU is enough to *hold* them. Whether it's enough to *serve* them depends on the traffic. Do the [Scenario 2](02-hundred-thousand-users.md) sums, and add copies when you need to.

**"How do we make sure customer A never gets customer B's voice?"** Your *code* chooses the booklet, from who's logged in. Never from something in the message. And test it.
