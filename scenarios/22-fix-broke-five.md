# Scenario 22: the fix that broke five other things

**The app:** a writing helper with one very long prompt.
**What you'll learn:** changing a prompt is changing code. Test it like code.

## What happened

A customer complains: "Your answers are too long." Arjun adds one line: *Keep it short.* The customer's happy. By evening there are five new complaints. The legal summary lost its warnings. The recipe lost its cooking times.

He adds another line to fix those. Something else breaks. The prompt is now 200 lines long, and everybody's scared to touch it.

**Arjun's first answer:** "I just need to find the perfect wording."

*Stop here. What's really missing?*

## Let's work it out

It's like fixing a wobbly table by sawing a bit off one leg. Then another. Then another.

![One small change to a prompt fixes one thing and quietly breaks others. A test set shows all of it before customers do.](../images/34-fix-broke-five.png)

**What are we really asking?** He tested his change on *one* example, the one that was complained about. How would he know about the rest?

**How much of a problem is it?** Nobody knows, and that's the problem.

**What runs out first?** Memory of what used to work.

**What's the cheapest fix?**

1. **Start a collection.** Every time something goes wrong, save the question and what a good answer needs. Thirty is a fine start. Real ones, not ones you invented. These collections are called **evals**.
2. **Write simple checks.** "The recipe has a cooking time." "The legal summary includes the warning." Many of these need no AI, only a few lines of code.
3. **Run all of it on every change.** See what got better *and* what got worse. Then decide.
4. **Save every version of the prompt**, with who changed it and why. When something breaks, go back in a minute.
5. **Split the giant prompt.** The recipe rules don't need to sit next to the legal rules.

```mermaid
flowchart LR
    C["Customer complains"] --> S["Save it as<br/>a test"]
    S --> P["Change the prompt"]
    P --> R["Run ALL the tests"]
    R -->|"something got worse"| P
    R -->|"better, nothing broke"| G["Ship it"]
```

**What do we give up?** An afternoon to set it up, and a few minutes each time. You'll earn it back the first week.

**How will we know it worked?** You stop being afraid to change the prompt. Seriously, that's the sign.

## If they keep asking

**"We don't have any test questions."** You have customers. Look at last week's chats and choose 30: some normal, some strange, some that went wrong.

**"The tests pass, but customers still complain."** Then your tests don't look like your customers. Add their complaints. A test set is never finished.
