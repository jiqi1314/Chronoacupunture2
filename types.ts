export interface AcupointResult {
  code: number;
  gua: string; // 卦名 (e.g., 坎)
  name: string; // 穴位名 (e.g., 申脈)
  meridian: string; // 經絡 (e.g., 足太陽膀胱經)
  bodyPart: 'hand' | 'foot'; // 部位 (手/足)
  description: string;
  // Detailed info
  position: string;
  functions: string;
  indications: string;
  contraindications?: string;
}

export interface CalculationDetail {
  dayStem: string;
  dayBranch: string;
  hourStem: string;
  hourBranch: string;
  dayStemScore: number;
  dayBranchScore: number;
  hourStemScore: number;
  hourBranchScore: number;
  totalScore: number;
  isYangDay: boolean;
  divisor: number;
  remainder: number;
  finalNumber: number; // The number used to lookup the acupoint (remainder or divisor if 0)
}

export interface FullAnalysis {
  gregorianDate: Date;
  lunarString: string;
  detail: CalculationDetail;
  acupoint: AcupointResult;
  pairedAcupoint?: AcupointResult;
  symptoms?: string;
}

export interface SearchResult {
  date: Date;
  analysis: FullAnalysis;
  matchType: 'main' | 'pair' | 'symptom';
  highlight: string;
}

export interface DailyScheduleItem {
  timeRange: string;
  branchName: string; // 子, 丑...
  startTime: Date; // The Date object to set if clicked
  analysis: FullAnalysis;
  isCurrent: boolean;
}