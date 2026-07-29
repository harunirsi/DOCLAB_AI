export type QuestionType = 'MULTIPLE_CHOICE' | 'CODE_SNIPPET' | 'SQL_PRACTICE';

export interface Question {
  id: string;
  labId: string;
  type: QuestionType;
  questionText: string;
  options: string[] | null;
  correctAnswer: string;
  explanation: string | null;
  initialCode: string | null;
  orderIndex: number;
}

export interface Lab {
  id: string;
  documentId: string;
  title: string;
  summary: string | null;
  createdAt: string;
  questions?: Question[];
}

export interface Document {
  id: string;
  userId: string;
  title: string;
  fileUrl: string;
  status: 'PROCESSING' | 'READY' | 'FAILED';
  createdAt: string;
}
