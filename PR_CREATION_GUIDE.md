# Pull Request Creation Guide

## Objective
Create a pull request to merge the 'master' branch into the 'main' branch.

## PR Details

**Title:** Merge master into main

**Base Branch:** main  
**Head Branch:** master

**Compare URL:** https://github.com/henriqinchains/OranGe-Definitive/compare/main...master

## PR Body

```markdown
This PR merges the 'master' branch into 'main' to synchronize the branches.

**Compare URL:** https://github.com/henriqinchains/OranGe-Definitive/compare/main...master

### Changes
This PR will bring the following commit from master into main:
- `21c69a6` - final

### Review Instructions
- Please review the changes carefully
- Verify that all changes are intentional
- Wait for CI checks to complete before merging
- Ensure commit history is preserved (standard merge commit is acceptable)

### Notes
- No reviewers have been automatically assigned
- No labels have been added
- Repository maintainers should assign reviewers as needed
```

## How to Create the PR

### Option 1: Using GitHub Web Interface
1. Navigate to: https://github.com/henriqinchains/OranGe-Definitive/compare/main...master
2. Click "Create pull request"
3. Set title as: "Merge master into main"
4. Copy the PR body content above
5. Click "Create pull request"

### Option 2: Using GitHub CLI (gh)
```bash
gh pr create \
  --base main \
  --head master \
  --title "Merge master into main" \
  --body "This PR merges the 'master' branch into 'main' to synchronize the branches.

Compare URL: https://github.com/henriqinchains/OranGe-Definitive/compare/main...master

### Changes
This PR will bring the following commit from master into main:
- \`21c69a6\` - final

### Review Instructions
- Please review the changes carefully
- Verify that all changes are intentional
- Wait for CI checks to complete before merging
- Ensure commit history is preserved (standard merge commit is acceptable)

### Notes
- No reviewers have been automatically assigned
- No labels have been added
- Repository maintainers should assign reviewers as needed"
```

### Option 3: Using GitHub API
```bash
curl -X POST \
  -H "Accept: application/vnd.github+json" \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "X-GitHub-Api-Version: 2022-11-28" \
  https://api.github.com/repos/henriqinchains/OranGe-Definitive/pulls \
  -d '{
    "title": "Merge master into main",
    "head": "master",
    "base": "main",
    "body": "This PR merges the '\''master'\'' branch into '\''main'\'' to synchronize the branches.\n\nCompare URL: https://github.com/henriqinchains/OranGe-Definitive/compare/main...master\n\n### Changes\nThis PR will bring the following commit from master into main:\n- `21c69a6` - final\n\n### Review Instructions\n- Please review the changes carefully\n- Verify that all changes are intentional\n- Wait for CI checks to complete before merging\n- Ensure commit history is preserved (standard merge commit is acceptable)\n\n### Notes\n- No reviewers have been automatically assigned\n- No labels have been added\n- Repository maintainers should assign reviewers as needed"
  }'
```

## Branch Analysis

### Current State
- **main branch** (commit: `10609d0`): "ultima atualização do OranGe"
- **master branch** (commit: `21c69a6`): "final"

The branches have diverged:
- master has 1 commit not in main
- main has 1 commit not in master

This will create a merge commit to reconcile the branches.

## Important Notes
- The PR will preserve full commit history
- A standard merge commit will be created when merged
- No assignees or labels will be added automatically
- Repository maintainers should handle reviewer assignment
