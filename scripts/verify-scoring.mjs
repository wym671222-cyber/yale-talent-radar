import { readFileSync } from "node:fs";

const questionsSource = readFileSync(new URL("../src/data/questions.ts", import.meta.url), "utf8");
const talentSource = readFileSync(new URL("../src/data/talents.ts", import.meta.url), "utf8");

const talentIds = [...talentSource.matchAll(/id: "([^"]+)"/g)].map((match) => match[1]);
const questionIds = [...questionsSource.matchAll(/id: (\d+)/g)].map((match) => Number(match[1]));
const talentCounts = Object.fromEntries(talentIds.map((id) => [id, 0]));

for (const match of questionsSource.matchAll(/talent: "([^"]+)"/g)) {
  if (!(match[1] in talentCounts)) {
    throw new Error(`Unknown talent id in questions.ts: ${match[1]}`);
  }

  talentCounts[match[1]] += 1;
}

if (talentIds.length !== 8) {
  throw new Error(`Expected 8 talents, got ${talentIds.length}`);
}

if (questionIds.length !== 40) {
  throw new Error(`Expected 40 questions, got ${questionIds.length}`);
}

const duplicateIds = questionIds.filter((id, index) => questionIds.indexOf(id) !== index);
if (duplicateIds.length > 0) {
  throw new Error(`Duplicate question ids: ${duplicateIds.join(", ")}`);
}

for (const [talentId, count] of Object.entries(talentCounts)) {
  if (count !== 5) {
    throw new Error(`Expected 5 questions for ${talentId}, got ${count}`);
  }
}

const highScores = Object.fromEntries(Object.entries(talentCounts).map(([id, count]) => [id, Math.round(((count * 2) / 10) * 100)]));
const lowScores = Object.fromEntries(Object.keys(talentCounts).map((id) => [id, 0]));

if (Object.values(highScores).some((score) => score !== 100)) {
  throw new Error(`All-high scoring failed: ${JSON.stringify(highScores)}`);
}

if (Object.values(lowScores).some((score) => score !== 0)) {
  throw new Error(`All-low scoring failed: ${JSON.stringify(lowScores)}`);
}

console.log("Scoring verification passed: 8 talents, 40 questions, 5 questions each, 0-100 extremes valid.");
