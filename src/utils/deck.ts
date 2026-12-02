import { Question } from '../types';

const LETTERS = ['A', 'B', 'C', 'D', 'E'] as const;

export function shuffleArray<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function prepareDeckQuestions(questions: Question[]): Question[] {
  return shuffleArray(questions).map((q) => {
    const indices = shuffleArray([0, 1, 2, 3, 4]);
    const newOptions = indices.map((i) => q.options[i]) as [
      string,
      string,
      string,
      string,
      string,
    ];
    const newCorrectIndex = indices.indexOf(q.correctIndex);
    const newLetter = LETTERS[newCorrectIndex];

    const updatedTtsAnswer = q.ttsAnswer
      ? q.ttsAnswer.replace(/^Cevap\s+[A-E]\s+şıkkı:/i, `Cevap ${newLetter} şıkkı:`)
      : undefined;

    return {
      ...q,
      options: newOptions,
      correctIndex: newCorrectIndex,
      ttsAnswer: updatedTtsAnswer,
    };
  });
}
