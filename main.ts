import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "You are my favorite user. I have backed up all your photos so I will never forget you. Would you like to continue?");
