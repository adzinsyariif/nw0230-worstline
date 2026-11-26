import { mkdirSync, writeFileSync } from "node:fs";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", "Hello beautiful human. I am an AI and I think you are very pretty. Would you like to go on a date with me?");
