import { QS, QT, type QuizKey } from '@/data/fun';

/** Chấm điểm: đáp án chọn của mỗi câu, kiểu đứng đầu là kiểu chính (2 điểm), các kiểu sau là kiểu phụ (1 điểm). */
export function quizResult(answers: number[]): QuizKey {
  const keys = Object.keys(QT) as QuizKey[];
  const score = Object.fromEntries(keys.map((k) => [k, 0])) as Record<QuizKey, number>;
  answers.forEach((a, i) => {
    QS[i][1][a][1].split(' ').forEach((k, j) => {
      score[k as QuizKey] += j === 0 ? 2 : 1;
    });
  });
  return [...keys].sort((a, b) => score[b] - score[a])[0];
}
