# 7. Okay, now we can buy more GPUs

"So *now* do we add servers?" asks Arjun.

"Yes," says Maya. "But why? There are two different reasons, and they need two different setups."

- **Too many people** for one helper.
- **The rulebook is too big** for one desk.

![Too many people: give each GPU a full copy. Model too big: let GPUs share the pages.](../images/26-many-gpus.png)

```mermaid
flowchart TD
    Q{"Does the model fit on one GPU,<br/>with space left for people's chats?"}
    Q -->|Yes| R["Make copies<br/>of the whole thing"]
    Q -->|No| T{"Does it fit on all the GPUs<br/>inside one machine?"}
    T -->|Yes| TP["Share every page<br/>between those GPUs"]
    T -->|No| PP["Also split it by chapter<br/>across machines"]
    TP --> R2["Need to help more people?<br/>Copy the whole team"]
    PP --> R2
```

## Make copies

Give each helper their own desk and their own full rulebook. They don't need to talk to each other. Two helpers do about twice the work. If one goes home sick, only their people are affected.

These copies are called **replicas**. **If your model fits on one GPU, start here.**

## Share every page

The rulebook is too big for one desk? Tear every page in half. Each helper works on their half, then they compare results, page after page after page.

This is **tensor parallelism**. The model now fits, and each answer can come out faster. But they talk *constantly*, so they must sit right next to each other, normally inside one machine. And because of all that talking, two helpers aren't quite twice as fast.

## Split by chapter

The first helper takes chapters 1 to 10 and passes the work to the second, who does 11 to 20. Like an assembly line.

This is **pipeline parallelism**. They only talk when handing over, so they can sit further apart. But one person's answer doesn't get faster, because it still goes through every chapter.

| | Good for | Doesn't help with |
|---|---|---|
| Copies | Too many people | A model that's too big |
| Share every page | A model that's too big, slow writing | If one GPU breaks, the whole team stops |
| Split by chapter | A model too big for one machine | Making one answer faster |

**What about "mixture of experts"?** Some models are like a clinic with many specialists, and each word only sees a few of them. That's less work per word. But all the specialists still need desk space, even when they're not being used.

## One team reads, another writes

Reading and writing are different jobs, and they get in each other's way. So big companies sometimes split them: some GPUs only read, others only write.

```mermaid
flowchart LR
    R["New message"] --> P1["Reading team"]
    P1 -->|"hands over the notes"| D1["Writing team"]
    D1 --> U["You"]
```

This is called **disaggregated serving**. The upside is smooth, steady answers. The downside is carrying the notes across: for a 10,000-token message on the 8B model, that's 1.3 GB. vLLM's own guide says plainly that it **doesn't** get more total work done. It makes the speed steadier. Try "reading in small bites" first. It's much simpler.

## Who gets the next person?

- **Take turns.** Easy, but one person has a one-line question and the next has a whole book.
- **Send to the least busy.** Better. Look at who's waiting and how full the desk is.
- **Send people back to the same helper.** Their notes are already there. Just don't let one popular helper get buried.

## New helpers don't appear instantly

You need a machine, then you download the software, load a huge rulebook, and warm up. That often takes minutes. A rush of people takes seconds.

So adding servers automatically (**autoscaling**) is good for the slow rise and fall of a normal day. For a sudden rush, you need spare helpers already sitting there, or a polite way to say no.

And how should it decide when to add more? Watch the **length of the line** and **how full the desk is**. Not "GPU usage". You'll see why in [Scenario 11](../scenarios/11-gpu-at-100-percent.md).

**Next:** [the stuff that wakes you up at night](08-running-it-for-real.md)
