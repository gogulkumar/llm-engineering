# Scenario 33: the table that turned into soup

**The app:** ask questions about your company's PDF reports.
**What you'll learn:** if it goes in as rubbish, it comes out as confident rubbish.

## What happened

The report has a clear table. Anyone can see that sales in the second quarter were 340. Arjun asks the bot. It says 120. He asks again. 510.

**Arjun's first answer:** "This AI can't even read a table!"

*Stop here. Have you seen what the AI saw?*

## Let's work it out

![People see a neat table. After the PDF is turned into plain text, the AI sees a jumble of words and numbers with no rows or columns.](../images/45-scanned-table.png)

**What are we really asking?** What did the AI *actually get*? Arjun had never looked. So he printed it out:

```
Sales Costs Q1 Q2 Q3 120 340 510 80 95 110
```

Which number is Q2 sales? Could *you* say for sure? The AI wasn't stupid. Someone had put its homework through a blender.

A PDF doesn't really contain a "table". It contains instructions: *put "340" here, put a line there*. When a simple tool pulls out the text, the rows and columns are gone. And an old scan is just a photo. There's no text in it at all.

**What runs out first?** Meaning. It's lost before the AI even starts.

**What's the cheapest fix?**

1. **Look at the text.** Always. Take ten documents and read exactly what the AI gets. This one habit solves a surprising number of "the AI is stupid" problems.
2. **Use a tool that understands page layout**, and keeps tables as tables.
3. **For scans or messy pages, show the AI a picture** of the page. Many models can read images. It costs more, so do it only for pages that need it.
4. **Never cut a table in half.** Keep the headings with the rows, or "340" ends up on its own, meaning nothing.
5. **For real number questions, use real numbers.** "What was the total for all of last year?" should be answered by the database, not by a PDF of a printout of the database.

```mermaid
flowchart LR
    P["PDF page"] --> K{"What is it?"}
    K -->|"plain text"| A["Simple text tool"]
    K -->|"tables, columns"| B["Layout tool"]
    K -->|"scan, handwriting"| C["Show it as a picture"]
    A & B & C --> L["YOU look at<br/>ten of them"]
```

**What do we give up?** Better reading is slower and costs more. But you read each document only once, and people ask about it a thousand times.

**How will we know it worked?** Write 50 questions where the answer is a number in a table. Check them all. And have the bot show the piece of the page that it used, so people can see for themselves.

## If they keep asking

**"Can the picture method also get numbers wrong?"** Yes! It can read a 3 as an 8, very confidently. For money, add checks: do the rows add up to the total?

**"We have 2 million old scans."** Don't do them all. Start with the ones people really ask about. It'll probably be a small part.
