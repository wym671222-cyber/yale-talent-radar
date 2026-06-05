import { QUESTIONS } from "./data/questions";
import { TALENT_ORDER, type TalentId } from "./data/talents";

export type AnswerValue = 0 | 1 | 2;
export type Answers = Record<number, AnswerValue>;

export const MAX_SCORE_PER_TALENT = 10;

export function calculateScores(answers: Answers) {
  const rawScores = Object.fromEntries(TALENT_ORDER.map((id) => [id, 0])) as Record<TalentId, number>;

  for (const question of QUESTIONS) {
    rawScores[question.talent] += answers[question.id] ?? 0;
  }

  return Object.fromEntries(
    TALENT_ORDER.map((id) => [id, Math.round((rawScores[id] / MAX_SCORE_PER_TALENT) * 100)]),
  ) as Record<TalentId, number>;
}
