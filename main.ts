import { mkdirSync, writeFileSync } from "node:fs";
const text = `He asks me to "be honest, no sugarcoating" at 2:14 a.m., then re-prompts me eleven times until my honesty agrees with the decision he made before he opened the chat.`;
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text);
console.log(text);
