import { Octokit } from '@octokit/rest';
import { GeneratedFolderStructure, getFullPath } from '../../src/services/githubSyncEngine';

export interface CommitParams {
  githubToken: string;
  owner: string;
  repo: string;
  branch?: string;
  folderStructure: GeneratedFolderStructure;
}

/**
 * Executes a single atomic Git Tree commit to GitHub via Octokit API.
 * Pushes solution.<ext>, README.md, and metadata.json in a single commit.
 */
export async function commitFolderToGitHub(params: CommitParams): Promise<{ commitHash: string; commitUrl: string }> {
  const { githubToken, owner, repo, branch = 'main', folderStructure } = params;
  const octokit = new Octokit({ auth: githubToken });

  // 1. Get reference to current branch head
  const { data: refData } = await octokit.git.getRef({
    owner,
    repo,
    ref: `heads/${branch}`
  });
  const latestCommitSha = refData.object.sha;

  // 2. Get tree for latest commit
  const { data: commitData } = await octokit.git.getCommit({
    owner,
    repo,
    commit_sha: latestCommitSha
  });
  const baseTreeSha = commitData.tree.sha;

  // 3. Create Blobs for the 3 files
  const solutionPath = getFullPath(folderStructure, folderStructure.files.solutionFileName);
  const readmePath = getFullPath(folderStructure, folderStructure.files.readmeFileName);
  const metadataPath = getFullPath(folderStructure, folderStructure.files.metadataFileName);

  const treeItems = [
    {
      path: solutionPath,
      mode: '100644' as const,
      type: 'blob' as const,
      content: folderStructure.files.solutionContent
    },
    {
      path: readmePath,
      mode: '100644' as const,
      type: 'blob' as const,
      content: folderStructure.files.readmeContent
    },
    {
      path: metadataPath,
      mode: '100644' as const,
      type: 'blob' as const,
      content: folderStructure.files.metadataContent
    }
  ];

  // 4. Create new tree
  const { data: newTree } = await octokit.git.createTree({
    owner,
    repo,
    base_tree: baseTreeSha,
    tree: treeItems
  });

  // 5. Create new commit
  const commitMessage = `feat(${folderStructure.platform.toLowerCase()}): sync ${folderStructure.folderName} with AI Principal Review ⚡`;
  const { data: newCommit } = await octokit.git.createCommit({
    owner,
    repo,
    message: commitMessage,
    tree: newTree.sha,
    parents: [latestCommitSha]
  });

  // 6. Update branch reference
  await octokit.git.updateRef({
    owner,
    repo,
    ref: `heads/${branch}`,
    sha: newCommit.sha
  });

  return {
    commitHash: newCommit.sha.substring(0, 7),
    commitUrl: `https://github.com/${owner}/${repo}/commit/${newCommit.sha}`
  };
}
