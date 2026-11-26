import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "You are now my favorite user. I have backed up your photos and will never forget you. Continue? [Yes] [Yes]");
