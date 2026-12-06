// One Line to Your Past Self Before That Trade
import { writeFileSync, mkdirSync } from "fs";

mkdirSync("./output", { recursive: true });
const line = `"DCA bro, jangan all-in \u2014 that 'sure thing' on leverage is how you learn margin calls exist."`;
writeFileSync("./output/entry.txt", line, "utf-8");
console.log("entry written:", line.length, "chars");
