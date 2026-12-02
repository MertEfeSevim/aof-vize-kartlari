export interface Question {
  id: string;
  courseId: string;
  unit: string;
  question: string;
  ttsQuestion?: string;
  options: [string, string, string, string, string];
  ttsOptions?: [string, string, string, string, string];
  correctIndex: number;
  explanation: string;
  ttsAnswer?: string;
}

export interface Course {
  id: string;
  code: string;
  name: string;
  shortDesc: string;
  unitScope: string;
  emoji: string;
  gradient: string;
  lightBg: string;
  borderColor: string;
  badgeBg: string;
  badgeText: string;
  accentHex: string;
  questions: Question[];
}
