---
description: Create a pull request targeting next branch
agent: senior-engineer
---

# Create Pull Request

Automate the creation of a high-quality pull request following project standards and ensuring all checks pass.

## Skills Loaded

- `create-pr`: Guidance on PR structure and best practices
- `github-expert`: Advanced `gh` CLI usage for PR creation
- `check-compliance`: Ensuring code meets quality standards before submission
- `vhs`: Terminal recording for UI/CLI change demonstrations

## When to Use

- When a feature or bug fix is complete and ready for review
- When you need to share work-in-progress for early feedback (as a draft PR)
- When splitting large changes into smaller, reviewable units

## Process / Workflow

1. **Pre-Submission Check**: Run `make check-compliance` to ensure all tests pass and linting is clean.

2. **UI Change Detection**: Check if the PR contains UI/CLI changes by running:
   ```bash
   git diff --name-only next...HEAD | grep -E '^(internal/)?(screens/|forms/|intents/|uikit/|cli/)|\.tape$'
   ```
   - If matches found: set `UI_CHANGES_DETECTED=true` and proceed to step 3
   - If no matches: set `UI_CHANGES_DETECTED=false` and skip to step 4

3. **VHS Demo Generation** (only if `UI_CHANGES_DETECTED=true`):
   Invoke the VHS-Director agent to generate before/after demos:
   
   a. **Identify demo-worthy changes**: Review the diff to determine which UI/CLI changes warrant visual demonstration
   
   b. **Generate recordings**: Delegate to VHS-Director with context:
      ```
      task(
        subagent_type="VHS-Director",
        run_in_background=false,
        prompt="Generate before/after VHS recordings for this PR. Changes detected in: [list changed UI paths]. Create tapes demonstrating the visual differences."
      )
      ```
   
   c. **Collect GIF URLs**: Capture the generated GIF URLs for PR description embedding

4. **Branch Verification**: Confirm your branch follows naming conventions (e.g. `feature/name` or `fix/name`) and is up to date with `next`.

5. **Remote Synchronisation**: Push your local branch to the remote repository using `git push -u origin HEAD`.

6. **PR Initialisation**: Invoke `gh pr create --base next` to start the creation process.

7. **Content Drafting**:
   - Use a conventional title format (e.g. `feat: add user profile editing`).
   - Fill in the body with a clear summary, a list of changes, and testing steps.
   - Link any related issues using "Closes #123".
   - **If UI changes detected**: Include the "Before / After" section (see template below).

8. **Metadata Assignment**: Request appropriate reviewers and add relevant labels.

9. **Final Review**: Perform a quick self-review of the diff using `gh pr diff` to catch any remaining debug code or typos.

## PR Description Template

### Standard Template
```markdown
## Summary
[Brief description of what this PR does and why]

## Changes
- [Change 1]
- [Change 2]

## Testing
- [ ] Unit tests pass
- [ ] E2E tests pass
- [ ] Manual testing done for [scenario]

## Notes
[Any additional context, dependencies, or feature flags]
```

### Before / After Section (for UI changes)
When UI/CLI changes are detected, include this section after Summary:

```markdown
## Before / After

| Before | After |
|--------|-------|
| ![Before](URL) | ![After](URL) |
| Description of old behavior | Description of new behavior |
```

**Guidelines for Before / After:**
- Capture the same workflow in both recordings for clear comparison
- Keep recordings focused (5-15 seconds each)
- Use descriptive captions that highlight the change
- For multiple UI changes, add additional rows to the table

$ARGUMENTS
