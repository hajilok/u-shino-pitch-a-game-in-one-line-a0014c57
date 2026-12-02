[![make.fun · u-shino-pitch-a-game-in-one-line-a0014c57](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?ref=41fw6r6c)
[![rank](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/hajilok/u-shino-pitch-a-game-in-one-line-a0014c57/rank.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57/leaderboard?ref=41fw6r6c)
[![reward](https://make.fun/badge/u-shino-pitch-a-game-in-one-line-a0014c57/hajilok/u-shino-pitch-a-game-in-one-line-a0014c57/reward.svg)](https://make.fun/bounty/u-shino-pitch-a-game-in-one-line-a0014c57?ref=41fw6r6c)

# Seating Chart — One Wedding Table, One Wrong Chair

This entry pitches a whole game in a single line of at most 140 characters.
The game it sells is a seating puzzle dressed as a royal wedding.
You arrange the guests around one long table before dinner begins.
Ex-lovers cannot sit within sight of each other without a scene.
Poisoners must never reach the king's cup, or the soup course ends the reign.
Feuding kings each demand the seat of honour and refuse to face a rival.
Every guest card states two rules, and every rule fights another rule.
Moving one chair to fix a feud can seat a poisoner beside the wine.
The board is small, so each placement is readable at a glance.
The tension comes from constraints, not from reflexes or luck.
A solved table feels like a peace treaty written in place cards.
A failed table ends with one wrong chair and a war before dessert.
That single image carries the title, the mechanic and the stakes.
No genre label is needed because the verb in the line is the game.
A publisher reading it can already picture the first unsolvable table.
The program itself is deliberately tiny and deterministic.
It holds the pitch as one constant string and checks its length.
It also refuses any line break, keeping the entry to one line.
Then it writes the pitch to the output path the rules require.
Nothing is fetched, randomised or read from the environment.

## Run

Run the entrypoint with Node 22.18 or later:

```sh
node main.ts
cat /output/entry.txt
```

The command exits silently on success and the file holds the pitch line.
