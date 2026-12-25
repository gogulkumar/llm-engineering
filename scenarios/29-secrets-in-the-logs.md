# Scenario 29: the diary nobody meant to keep

**The app:** a health chat. People tell it very private things.
**What you'll learn:** the leak often isn't in the AI. It's in the notes you keep about it.

## What happened

To find bugs, Arjun's team saves every chat. Sensible! A year later, someone looks into that folder. Names, phone numbers, illnesses. Two million chats, forever, and every developer can open it. So can the outside company that makes their charts.

Then a user writes, "Please delete everything you have about me." Nobody knows where "everything" is.

**Arjun's first answer:** "But our AI company promised not to train on our data!"

*Stop here. Does that help?*

## Let's work it out

![One chat ends up in five places: the database, the logs, the chart tool, the test set and the AI company. Cleaning it first and keeping it for a short time shrinks the problem.](../images/41-secrets-in-the-logs.png)

**What are we really asking?** Where does one message *go*? Follow it with your finger. The app's database. The logs. The chart tool. The AI company. The test questions someone copied into a spreadsheet. The AI company's promise covers *one* of those. (And read it carefully. "We don't train on it" doesn't mean "we don't keep it".)

**How much of a problem is it?** Two million chats × every person and tool that can read them. You can't leak what you don't have.

**What runs out first?** Your users' trust. You usually only get it once.

**What's the cheapest fix?** Keep less.

1. **Do you need the words at all?** To see if the app is slow, you need the time and the length. Not the illness.
2. **Clean before saving.** Swap names, numbers and emails for `[NAME]` and `[PHONE]`. Tools can help, but they miss things. "My neighbour, the only dentist in the village" has no name in it, and everyone knows who it is.
3. **Delete automatically.** For example, after 30 days. A folder that empties itself can't grow for a year.
4. **Lock it.** Few people, and write down who looked.
5. **Give each user a number**, and keep it with everything you store. Then "delete everything about me" is one search, not a treasure hunt.

**What do we give up?** Some bugs get harder to find. So let people press a button: "Share this chat to help us fix it." The ones who agree are usually plenty.

**How will we know it worked?** Invent a user called "Testy McTest" with a fake phone number. Chat a bit. Then search *everywhere* for that number. Then ask for it to be deleted, and search again.

## If they keep asking

**"Which laws do we have to follow?"** That depends on the country and on the kind of data, and health data is usually stricter. Ask someone who knows the law, *before* launch. You're the engineer: your job is to know where the data goes, so that they can answer.

**"Should we run the AI ourselves, to be safe?"** It removes one of the five places. Look at the other four first.
