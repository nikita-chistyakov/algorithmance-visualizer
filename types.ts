export interface DataPoint {
  n: number;
  userOps: number;
  altOps: number;
}

export interface AnalysisResult {
  title: string;
  userBigO: string;
  altBigO: string;
  explanation: string;
  comparisonFactor: number; // e.g., 20 for "20x faster"
  comparisonText: string;
  data: DataPoint[];
  suggestion?: string;
}

export enum AnalysisStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}