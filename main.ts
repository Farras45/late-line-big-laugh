// Late Line, Big Laugh — make.fun bounty entry.
// Writes one fixed excuse line to /output/entry.txt.
// Deterministic: the same line on every run.

import { readdirSync, rmSync, writeFileSync } from "node:fs";

const LINE =
  "A moving truck blocked my driveway, so I helped them load it \u2014 they tipped me in furniture.";

// The gate requires 1–140 characters (excluding the trailing newline).
// Fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 140 || LINE.trim().length === 0) {
  throw new Error(`Entry line is ${LINE.length} characters; gate requires 1–140.`);
}

// Clear only the CONTENTS of /output — never delete the directory itself,
// because it is a grader mount.
for (const name of readdirSync("/output")) {
  rmSync(`/output/${name}`, { recursive: true, force: true });
}

writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
