import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "Most meetings exist so people who won't read an email can watch someone else read it out loud \u2014 and charge the company for the privilege.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
