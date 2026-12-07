import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "In 300 metres, turn left into the cornfield. The cornfield has been expecting you since Tuesday.";

if (line.length < 1 || line.length > 200 || line.includes("\n")) {
  throw new Error("entry line must be a single line of 1-200 characters");
}
if (Buffer.byteLength(line, "utf8") > 120) {
  throw new Error("entry line must be at most 120 bytes");
}
if (!line.endsWith(".")) {
  throw new Error("entry line must end with a period");
}
if (!line.includes("metres")) {
  throw new Error("entry line must mention metres");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
