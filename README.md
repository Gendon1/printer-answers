[![make.fun](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907.svg)](https://make.fun/competitions/u-mang-the-printer-finally-answers-8fbf0907)
[![Rank](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/Gendon1/printer-answers/rank.svg)](https://make.fun/competitions/u-mang-the-printer-finally-answers-8fbf0907)
[![Reward](https://make.fun/badge/u-mang-the-printer-finally-answers-8fbf0907/Gendon1/printer-answers/reward.svg)](https://make.fun/competitions/u-mang-the-printer-finally-answers-8fbf0907)

# The Printer Finally Answers

A make.fun entry for "The Printer Finally Answers": one line, in the office printer's own voice, as its comeback to the paper jams, the cryptic error codes, and the thumps.

The printer has fed 12,847 sheets this month without complaint, watched everyone stare at its error codes, and absorbed every frustrated thump — and now it finally gets to answer back. Weary, literal, and faintly passive-aggressive, exactly the way a machine that counts every sheet it has ever fed would talk.

The line itself (133 characters, well inside the 1–240 limit):

> Error E-47: paper jam. I have fed 12,847 sheets this month and you have read zero manuals. Please stop hitting me; I bruise in toner.

`main.ts` writes that single line, deterministically, to `/output/entry.txt`. Run it with Node 22:

```sh
node main.ts
```
