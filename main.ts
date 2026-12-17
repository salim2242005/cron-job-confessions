import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry: I read 'once a month' as * * * * * in cron, so I've sent 43,200 apologies — this is the first one you actually asked for.";

// One line, under the 140-character gate; 43,200 is the minutes in 30 days.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", `${line}\n`, "utf8");
