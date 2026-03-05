---
description: Run a retrospective session to reflect on work and identify improvements
agent: tech-lead
---

# Retrospective Session

Conduct a structured retrospective to learn from recent work, identify what went well, what didn't, and define concrete actions for improvement.

## Skills Loaded

- `retrospective`
- `critical-thinking`
- `assumption-tracker`
- `systems-thinker`
- `memory-keeper`
- `note-taking`

## When to Use / Purpose

- After completing a major feature or project
- Following a production incident or challenging bug
- Periodically (e.g., weekly/sprint) to refine workflows
- When recurring problems or friction points are identified
- To capture and institutionalise learnings from success or failure
- Invoked by `/learn` when it detects need for deeper reflection

## Relationship with /learn

- **`/learn`**: Quick session capture (5-10 min) - stores discoveries in memory/KB
- **`/retro`**: Deep reflection (20-30 min) - 4Ls format, root cause analysis, action items
- `/learn` may delegate to `/retro` for incidents, recurring issues, or major milestones

## Process / Workflow

1. **Scope the Retrospective**: Review `$ARGUMENTS` to determine what period/work to reflect on.
   - If not specified, analyse recent memory graph entries and git commits to identify scope
   - Default: last 7 days of work or the most recent completed task

2. **Gather Timeline**: Reconstruct what happened
   - Search memory graph for recent discoveries, changes, and decisions
   - Review git commits, PR activity, test results
   - Identify key events, decisions, and outcomes

3. **4Ls Analysis**: Apply the 4Ls retrospective format
   - **Liked**: What went well? (e.g., "The new CI pipeline saved us hours")
   - **Learned**: What new knowledge was gained? (e.g., "Library X has memory leaks")
   - **Lacked**: What was missing? (e.g., "Clear requirements for edge cases")
   - **Longed For**: What do we want next time? (e.g., "More pair programming during refactor")

4. **Root Cause Analysis**: For problems, use 5 Whys technique
   - Distinguish root causes from contributing factors
   - Focus on system issues, not individual blame
   - Document in blameless, factual language

5. **Identify Patterns**: Look for recurring themes
   - Search memory graph for similar past incidents/learnings
   - Identify if this is a new problem or a repeat
   - Call out "retrospective amnesia" if same issues recur

6. **Define Actions**: Create specific, actionable improvements
   - Each action must have: clear description, owner (or "team"), time-bound deadline
   - Actions should address root causes, not symptoms
   - Prefer system/process changes over individual behaviour changes

7. **Document Learnings**: Store in multiple locations
   - **Memory graph**: Key discoveries, root causes, action items (memory-keeper)
   - **Obsidian vault**: Full retrospective note with 4Ls, timeline, analysis (note-taking)
   - **Project documentation**: Update ADRs, runbooks, or process docs as needed

8. **Report Results**: Summarise to user
   - Brief summary of 4Ls findings
   - Key learnings and root causes identified
   - Concrete action items with owners and timelines
   - Links to created documentation

## Anti-patterns to Avoid

- ❌ **Pointing fingers**: Never blame individuals; focus on system failures
- ❌ **Retrospective amnesia**: If identifying same problems repeatedly, escalate
- ❌ **Skipping successes**: Equally important to understand why things went well
- ❌ **Vague actions**: "Do better" is not an action; "Add integration test to CI pipeline by Friday" is

## Example Usage

```bash
# Run retro on recent work (auto-detect scope)
/retro

# Run retro on specific feature
/retro for the user authentication refactor

# Run retro on incident
/retro for the production deployment failure on 2026-03-04

# Weekly workflow improvement retro
/retro for this week's development workflow
```

$ARGUMENTS
