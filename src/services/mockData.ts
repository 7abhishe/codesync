import { Submission, UserStats } from '../types/codeSync';
import { generateAIPrincipalReview } from './aiReviewService';

export const INITIAL_SUBMISSIONS: Submission[] = [
  {
    id: 'sub-1',
    problemId: '1',
    problemTitle: 'Two Sum',
    platform: 'LeetCode',
    topic: 'Arrays & Hashing',
    difficulty: 'Easy',
    language: 'C++',
    runtime: '4 ms',
    memory: '10.8 MB',
    timestamp: '2 mins ago',
    accepted: true,
    code: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        unordered_map<int, int> mp;
        for (int i = 0; i < nums.size(); i++) {
            int diff = target - nums[i];
            if (mp.count(diff)) {
                return {mp[diff], i};
            }
            mp[nums[i]] = i;
        }
        return {};
    }
};`
  },
  {
    id: 'sub-2',
    problemId: '1500A',
    problemTitle: 'Maximum Sum Array Subsegments',
    platform: 'Codeforces',
    topic: 'Dynamic Programming',
    difficulty: 'Div2',
    language: 'Python',
    runtime: '45 ms',
    memory: '14.2 MB',
    timestamp: '1 hour ago',
    accepted: true,
    code: `import sys

def solve():
    n = int(sys.stdin.readline())
    arr = list(map(int, sys.stdin.readline().split()))
    max_so_far = arr[0]
    curr_max = arr[0]
    for i in range(1, n):
        curr_max = max(arr[i], curr_max + arr[i])
        max_so_far = max(max_so_far, curr_max)
    print(max_so_far)

if __name__ == '__main__':
    solve()`
  },
  {
    id: 'sub-3',
    problemId: 'START112',
    problemTitle: 'Tree Distances & Centroid Decomposition',
    platform: 'CodeChef',
    topic: 'Trees & Graphs',
    difficulty: '4 Star',
    language: 'C++',
    runtime: '120 ms',
    memory: '32.1 MB',
    timestamp: '3 hours ago',
    accepted: true,
    code: `#include <bits/stdc++.h>
using namespace std;

const int MAXN = 200005;
vector<int> adj[MAXN];
int sz[MAXN], is_removed[MAXN];

void get_sz(int u, int p) {
    sz[u] = 1;
    for (int v : adj[u]) {
        if (v != p && !is_removed[v]) {
            get_sz(v, u);
            sz[u] += sz[v];
        }
    }
}`
  },
  {
    id: 'sub-4',
    problemId: '51',
    problemTitle: 'N-Queens',
    platform: 'LeetCode',
    topic: 'Backtracking',
    difficulty: 'Hard',
    language: 'TypeScript',
    runtime: '72 ms',
    memory: '48.5 MB',
    timestamp: '1 day ago',
    accepted: true,
    code: `function solveNQueens(n: number): string[][] {
    const res: string[][] = [];
    const board: string[][] = Array(n).fill('.').map(() => Array(n).fill('.'));
    const cols = new Set<number>();
    const diag1 = new Set<number>();
    const diag2 = new Set<number>();

    function backtrack(r: number) {
        if (r === n) {
            res.push(board.map(row => row.join('')));
            return;
        }
        for (let c = 0; c < n; c++) {
            if (cols.has(c) || diag1.has(r - c) || diag2.has(r + c)) continue;
            cols.add(c); diag1.add(r - c); diag2.add(r + c);
            board[r][c] = 'Q';
            backtrack(r + 1);
            board[r][c] = '.';
            cols.delete(c); diag1.delete(r - c); diag2.delete(r + c);
        }
    }
    backtrack(0);
    return res;
}`
  }
];

// Attach AI reviews
INITIAL_SUBMISSIONS.forEach(s => {
  s.scorecard = generateAIPrincipalReview(s);
});

export const INITIAL_USER_STATS: UserStats = {
  totalSolved: 482,
  currentStreak: 19,
  longestStreak: 45,
  acceptanceRate: 94.8,
  platformBreakdown: {
    LeetCode: 295,
    Codeforces: 112,
    CodeChef: 75,
    AtCoder: 0,
    HackerRank: 0
  },
  languageBreakdown: {
    'C++': 240,
    'Python': 142,
    'TypeScript': 65,
    'Java': 35
  },
  difficultyBreakdown: {
    Easy: 150,
    Medium: 240,
    Hard: 92
  },
  recentSyncs: INITIAL_SUBMISSIONS
};
