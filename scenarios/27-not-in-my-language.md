# Scenario 27: great in English, bad in Tamil

**The app:** a farming helper used across India.
**What you'll learn:** "it works" often means "it works in English".

## What happened

In English, the app is brilliant. Then it launches in Tamil. Answers are slower, cost more, and are sometimes plain odd. Farmers mix languages too: "Tomato plant *la* yellow leaves *varuthu*, what to do?" The app has no idea.

**Arjun's first answer:** "Let's translate everything into English and back."

*Stop here. What could go wrong with that?*

## Let's work it out

![The same sentence is cut into 10 pieces in English and 30 in another language, so it costs more and takes longer.](../images/39-not-in-my-language.png)

**What are we really asking?** Three different things are going wrong. Pull them apart.

*Cost and speed.* AI doesn't read words. It reads small pieces called tokens. Most models learned their pieces mainly from English, so an English word is often a single piece. A Tamil word may be chopped into many. Say the same sentence is 10 pieces in English and 30 in Tamil (an example: count your own!). Then you pay three times more, wait three times longer for the answer, and the chat fills up three times sooner.

*Quality.* The AI has simply read far more English.

*Search.* The farmer asks in Tamil. The help pages are in English. A search built for one language may not connect the two.

**How much of a problem is it?** You can't tell from the English scores. Test every language **separately**. An average hides it completely: 95 in English and 60 in Tamil might still look like a decent 88, if most of your test is English.

**What's the cheapest fix?**

1. **Try other models.** They differ a *lot* in languages other than English. This may be the easiest win.
2. **Use a search that understands many languages**, and test it with real Tamil questions.
3. **Collect real messages.** How farmers *really* type: mixed, misspelled, in English letters.
4. **Keep instructions in English, answer in Tamil.** This sometimes works better. Test it.

And translating there and back? It can work, and it's worth testing. But a plant's local name can turn into something else on the way. Then the farmer gets confident advice about the *wrong plant*. Keep a small list of local names that must never be translated wrongly.

**What do we give up?** A model that's better at Tamil may be a bit worse at something else. You might use different models for different languages.

**How will we know it worked?** People who speak Tamil every day read the answers. Not a translation tool. And ask one who farms.

## If they keep asking

**"Most users speak English. Is it worth it?"** Maybe they speak English because the others gave up on you. Look at who leaves after the first message.

**"Can an AI judge check the Tamil answers?"** Only after [you've checked the judge](23-judge-loves-long.md), in Tamil.
