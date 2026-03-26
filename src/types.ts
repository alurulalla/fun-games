// types.ts
export type GameState = "menu" | "spin" | "memory" | "quiz";

export interface MemoryCard {
  id: number;
  emoji: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export interface Question {
  id: number;
  text: string;
  options: string[];
  correct: number;
  ageGroup: "4-6" | "7-9" | "10-12";
}
