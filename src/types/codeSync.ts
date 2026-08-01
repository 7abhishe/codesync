export type Platform = 'LeetCode' | 'Codeforces' | 'CodeChef' | 'AtCoder' | 'HackerRank';

export type Difficulty = 'Easy' | 'Medium' | 'Hard' | 'Div3' | 'Div2' | 'Div1' | '1 Star' | '2 Star' | '3 Star' | '4 Star' | '5 Star';

export interface Submission {
  id: string;
  problemTitle: string;
  problemId: string;
  platform: Platform;
  topic: string;
  difficulty: Difficulty;
  language: 'C++' | 'Python' | 'Java' | 'TypeScript' | 'Go';
  runtime: string;
  memory: string;
  code: string;
  timestamp: string;
  accepted: boolean;
  scorecard?: AIScorecard;
}

export interface AIScorecard {
  readabilityScore: number;     // out of 10
  maintainabilityScore: number; // out of 10
  optimizationScore: number;   // out of 10
  interviewReadiness: number;  // out of 10
  overallScore: number;        // out of 10
  timeComplexity: string;
  spaceComplexity: string;
  summaryFeedback: string;
  keyStrengths: string[];
  refactoringSuggestions: string[];
  edgeCasesChecked: string[];
  improvedCodeSnippet?: string;
  interviewQuestions: string[];
}

export interface GeneratedFolderStructure {
  platform: Platform;
  topic: string;
  folderName: string;
  files: {
    solutionFileName: string;
    solutionContent: string;
    readmeFileName: string;
    readmeContent: string;
    metadataFileName: string;
    metadataContent: string;
  };
}

export interface UserStats {
  totalSolved: number;
  currentStreak: number;
  longestStreak: number;
  acceptanceRate: number;
  platformBreakdown: Record<Platform, number>;
  languageBreakdown: Record<string, number>;
  difficultyBreakdown: {
    Easy: number;
    Medium: number;
    Hard: number;
  };
  recentSyncs: Submission[];
}
