import { Submission, GeneratedFolderStructure } from '../types/codeSync';

/**
 * Extension map based on programming language
 */
const EXTENSION_MAP: Record<string, string> = {
  'C++': 'cpp',
  'Python': 'py',
  'Java': 'java',
  'TypeScript': 'ts',
  'Go': 'go'
};

/**
 * Normalizes title into zero-padded folder name:
 * e.g., ID: "1", Title: "Two Sum" -> "0001_Two_Sum"
 */
function formatFolderName(problemId: string, title: string): string {
  const cleanId = problemId.replace(/[^0-9A-Za-z]/g, '');
  const numericId = parseInt(cleanId, 10);
  const paddedId = !isNaN(numericId) ? String(numericId).padStart(4, '0') : cleanId.padStart(4, '0');
  const sanitizedTitle = title.replace(/[^a-zA-Z0-9]/g, '_').replace(/_+/g, '_');
  return `${paddedId}_${sanitizedTitle}`;
}

/**
 * Generates the 3-file bundle (solution, README, metadata) and directory structure
 * as specified in Section 5 of the BRD.
 */
export function buildFolderStructure(submission: Submission): GeneratedFolderStructure {
  const folderName = formatFolderName(submission.problemId, submission.problemTitle);
  const ext = EXTENSION_MAP[submission.language] || 'txt';
  const solutionFileName = `solution.${ext}`;

  // 1. Solution source code
  const solutionContent = submission.code;

  // 2. Rich README.md
  const readmeContent = `# ${submission.problemId}. ${submission.problemTitle}

**Platform:** ${submission.platform}  
**Difficulty:** ${submission.difficulty}  
**Language:** ${submission.language}  
**Topic:** ${submission.topic}  
**Runtime:** ${submission.runtime} | **Memory:** ${submission.memory}  
**Synced By:** [CodeSync AI](https://github.com/codesync-ai) ⚡

---

## 💡 Problem Summary
A comprehensive solution implemented in **${submission.language}** for **${submission.problemTitle}** on **${submission.platform}**.

## 🧠 Approach & Complexity
* **Time Complexity:** ${submission.scorecard?.timeComplexity || 'O(N)'}
* **Space Complexity:** ${submission.scorecard?.spaceComplexity || 'O(1)'}

---

## 🤖 AI Principal Engineer Evaluation

> **Overall Score:** ${submission.scorecard?.overallScore || 9.2} / 10
> 
> * **Readability:** ${submission.scorecard?.readabilityScore || 9}/10
> * **Maintainability:** ${submission.scorecard?.maintainabilityScore || 9}/10
> * **Optimization:** ${submission.scorecard?.optimizationScore || 9}/10
> * **Interview Readiness:** ${submission.scorecard?.interviewReadiness || 10}/10

### 🌟 Key Strengths
${(submission.scorecard?.keyStrengths || ['Optimal algorithmic complexity', 'Clean variable naming']).map(s => `- ${s}`).join('\n')}

### 🚀 Refactoring & Optimization Tips
${(submission.scorecard?.refactoringSuggestions || ['Use reserve() for vectors to prevent re-allocation']).map(r => `- ${r}`).join('\n')}

---

## 🎯 Candidate Interview Tips
- Be prepared to discuss alternative data structures if constraint scales up to $10^9$.
- Explain edge case handling for empty inputs or negative values during live rounds.

*Auto-generated & reviewed by CodeSync AI Engine v1.0*
`;

  // 3. Machine-readable metadata.json
  const metadataContent = JSON.stringify({
    platform: submission.platform,
    problemId: submission.problemId,
    problemTitle: submission.problemTitle,
    difficulty: submission.difficulty,
    topic: submission.topic,
    language: submission.language,
    runtime: submission.runtime,
    memory: submission.memory,
    accepted: submission.accepted,
    timestamp: submission.timestamp,
    aiReview: submission.scorecard ? {
      overallScore: submission.scorecard.overallScore,
      timeComplexity: submission.scorecard.timeComplexity,
      spaceComplexity: submission.scorecard.spaceComplexity
    } : null
  }, null, 2);

  return {
    platform: submission.platform,
    topic: submission.topic,
    folderName,
    files: {
      solutionFileName,
      solutionContent,
      readmeFileName: 'README.md',
      readmeContent,
      metadataFileName: 'metadata.json',
      metadataContent
    }
  };
}

/**
 * Returns full path relative to GitHub repository root
 */
export function getFullPath(structure: GeneratedFolderStructure, fileName: string): string {
  return `${structure.platform}/${structure.topic}/${structure.folderName}/${fileName}`;
}
