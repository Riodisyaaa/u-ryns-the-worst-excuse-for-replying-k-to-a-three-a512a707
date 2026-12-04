import { mkdirSync, writeFileSync } from "node:fs";

// The worst excuse for replying "k" to a three-paragraph message:
// a dying phone, a heartfelt reply lost, and only one letter left
// with enough battery to send.
const ENTRY =
  "I wrote a whole heartfelt reply, but my phone died at 1% battery, so it sent the only letter it could afford: k.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
