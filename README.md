# The Friday Ship Lie-Off

One line: the most convincing lie a developer tells themselves right before shipping on a Friday. main.ts writes it to entry.txt deterministically.

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be)

[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/TejashPrakash/friday-ship-lie/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/leaderboard)

[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/TejashPrakash/friday-ship-lie/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-friday-ship-lie-off-9b46c6be/leaderboard)

## Run

```sh
node main.ts
```

Writes `entry.txt` into `$MAKEFUN_OUTPUT_DIR` (default `/output`). Node 22+, standard library only,
no dependencies and no network. The text is fixed in the source, so the run is deterministic.
