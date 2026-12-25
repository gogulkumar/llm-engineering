# Scenario 13: twice as fast, and quietly wrong

**Product:** an assistant that turns questions into SQL.
**Lesson:** speed is easy to see. Damage to quality isn't.

## The situation

Arjun moves to a 4-bit model on a new engine. It's twice as fast. Everyone celebrates. Three weeks later, a customer finds that reports have been wrong since the change.

**Arjun's first answer:** "I tried ten questions. They looked fine."

## Walk through it

**1. Clarify.** What changed? Precision *and* engine, together. That was the first mistake: two suspects.

**2. Count.** Suppose the error rate went from 4% to 8%. Ten test questions have a 43% chance of showing *no* error at 8%. **"Ten looked fine" is close to a coin flip.**

To separate 4% from 8% reliably you need hundreds of examples, ideally the *same* ones on both versions.

**3. Find the limit.** Not the GPU: the lack of a test. And check these before blaming quantization, because they're common and easier to fix:

| Suspect | How to check |
|---|---|
| Different chat template or special tokens | Compare the exact token IDs sent |
| Different default temperature or stop rules | Set them all explicitly |
| Input silently shortened | Log token counts in and out |
| Quantization | Run the 16-bit model on the *new* engine |

**4. Fix.**

```mermaid
flowchart LR
    C["Change one thing"] --> O["Fixed test set<br/>old vs new"]
    O -->|worse| X["Reject"]
    O -->|"as good"| S["Shadow: copy real traffic,<br/>don't show results"]
    S --> K["Small share of users"]
    K -->|"quality or speed drops"| X
    K -->|good| A["Everyone"]
    A --> M["Keep sampling"]
```

For SQL there is an excellent test: **run the query and compare the results**. Use objective checks like that wherever possible. Where another model must judge, check that judge against people first.

If 4-bit is the culprit, options are 8-bit, a better 4-bit method, leaving sensitive layers at higher precision, or sending hard questions to the full model.

**5. The cost.** Testing slows each release by hours or days. Compare that with three weeks of wrong reports.

**6. Prove it.** Release only if quality stays within an agreed margin **and** speed improves. Break the results down by type: an average can hide that all the *multi-table* queries broke.

## If they push further

**"Outputs differ slightly between runs, even at temperature 0. A bug?"** Often not. Batch composition changes the order of floating-point arithmetic, and close calls can flip. Compare *correctness*, not exact text.

**"Does speculative decoding need this test too?"** In theory the standard form preserves the output distribution. In practice, test it: implementations have bugs and some variants are deliberately approximate.
