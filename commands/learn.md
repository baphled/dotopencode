---
description: Capture session learnings, update memory graph and knowledge base
agent: Knowledge Base Curator
---

# Session Learning Capture

Capture discoveries, learnings, and patterns from the current session and store them in the memory graph and knowledge base for future reference.

## Skills Loaded

- `memory-keeper`
- `knowledge-base`
- `note-taking`
- `retrospective`
- `critical-thinking`

## When to Use / Purpose

- At the end of a work session to capture what was learned
- After solving a difficult bug or problem
- When discovering new patterns or techniques
- After completing a feature or significant task
- To build institutional memory across sessions

## Process / Workflow

1. **Review Session Activity**: Analyse what happened in this session
   - Search memory graph for recent entries created this session
   - Review git commits made (if any)
   - Identify key decisions, discoveries, and solutions

2. **Identify Learnings**: Categorise findings
   - **Discoveries**: New knowledge about the codebase, tools, or patterns
   - **Solutions**: How bugs were fixed, problems solved
   - **Decisions**: Architecture choices, trade-offs made
   - **Patterns**: Recurring themes or anti-patterns identified
   - **Mistakes**: What didn't work and why (blameless)

3. **Capture in Memory Graph**: Store structured knowledge
   - Create/update entities for new concepts, patterns, problems
   - Add observations with context (what, where, why)
   - Create relations between related discoveries
   - Tag with appropriate entity types (pattern, bug, decision, etc.)

4. **Update Knowledge Base**: Document in Obsidian vault
   - Create atomic notes for significant learnings
   - Link to existing MOCs (Maps of Content)
   - Update relevant runbooks or ADRs if needed
   - Follow PARA structure and proper frontmatter

5. **Assess If Retrospective Needed**: Determine if deeper reflection required
   - If significant incident/failure occurred → delegate to `/retro`
   - If recurring problem identified → delegate to `/retro`
   - If major milestone completed → delegate to `/retro`
   - Otherwise → capture learnings and finish

6. **Report Summary**: Tell user what was captured
   - List key learnings stored
   - Mention memory entities created/updated
   - Reference knowledge base notes created
   - Recommend `/retro` if deeper reflection would help

## Integration with /retro

- `/learn` is for **quick session capture** (5-10 min)
- `/retro` is for **deep reflection** (20-30 min)
- `/learn` may invoke `/retro` when it detects patterns requiring deeper analysis

## Anti-patterns to Avoid

- ❌ **Storing everything**: Focus on reusable, searchable knowledge
- ❌ **Vague observations**: Be specific about what, where, why
- ❌ **Duplicate entries**: Search memory first before creating new entities
- ❌ **Skipping context**: Always capture why something matters, not just what

## Example Usage

```bash
# Capture learnings after work session
/learn

# Capture specific learning with context
/learn about the API rate limiting bug we fixed

# Capture and potentially trigger retro
/learn - this was a tough session with several false starts
```

$ARGUMENTS
