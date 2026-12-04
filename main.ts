import { mkdirSync, writeFileSync } from "node:fs";

const line = "Sorry I'm late, a raccoon in a tiny Mets cap swiped my car keys at 8:07 and traded them to a goose for one french fry outside Rosa Alvarez's house.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
