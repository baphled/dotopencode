/**
 * Skill Content Injection
 *
 * Injects skill content blocks into agent prompts with a 35KB ceiling guard.
 * Baseline skills are always injected regardless of ceiling. Non-baseline
 * skills are dropped progressively when total content would exceed the ceiling.
 */

/** Maximum total injected skill content size in bytes (35KB). */
export const PROMPT_SIZE_CEILING = 35 * 1024

/**
 * Interface for a skill content cache.
 * Structurally compatible with SkillContentCache.
 */
export interface SkillCache {
  hasSkill(name: string): boolean
  getSkillContent(name: string): string | undefined
}

/** Input to injectSkillContent. */
export interface InjectionInput {
  skills: string[]
  sources: Array<{ skill: string; source: string; pattern?: string }>
  originalPrompt: string
  skillCache: SkillCache | null
}

/** Result of injectSkillContent. */
export interface InjectionResult {
  injected: boolean
  ceilingExceeded: boolean
  prompt: string
  skillsDropped: string[]
}

/**
 * Build a skill content block in the canonical format.
 */
function buildBlock(name: string, content: string): string {
  return `<skill name="${name}">\n${content}\n</skill>`
}

/**
 * Compute the byte size of a set of blocks joined in canonical format.
 */
function computeSize(blocks: string[]): number {
  if (blocks.length === 0) return 0
  return Buffer.byteLength(blocks.join('\n\n') + '\n\n', 'utf-8')
}

/**
 * Inject skill content blocks into the original prompt.
 *
 * Baseline skills (source === 'baseline') are always injected and are exempt
 * from the ceiling budget. Non-baseline skills are dropped when the total
 * size of all skills exceeds PROMPT_SIZE_CEILING.
 *
 * Ordering: baseline-sourced skills appear before non-baseline skills.
 */
export function injectSkillContent(input: InjectionInput): InjectionResult {
  const { skills, sources, originalPrompt, skillCache } = input

  if (skillCache === null || skills.length === 0) {
    return {
      injected: false,
      ceilingExceeded: false,
      prompt: originalPrompt,
      skillsDropped: [],
    }
  }

  const sourceMap = new Map<string, string>()
  for (const s of sources) {
    sourceMap.set(s.skill, s.source)
  }

  const baselineSkills = skills.filter(s => sourceMap.get(s) === 'baseline')
  const nonBaselineSkills = skills.filter(s => sourceMap.get(s) !== 'baseline')

  // Build all blocks to compute total size
  const allBlocks: string[] = []
  for (const skill of [...baselineSkills, ...nonBaselineSkills]) {
    const content = skillCache.getSkillContent(skill)
    if (content !== undefined) {
      allBlocks.push(buildBlock(skill, content))
    }
  }

  const totalSize = computeSize(allBlocks)
  const ceilingExceeded = totalSize > PROMPT_SIZE_CEILING

  // Baseline blocks — always injected
  const injectedBlocks: string[] = []
  for (const skill of baselineSkills) {
    const content = skillCache.getSkillContent(skill)
    if (content !== undefined) {
      injectedBlocks.push(buildBlock(skill, content))
    }
  }

  // Non-baseline blocks — only inject if ceiling not exceeded
  const skillsDropped: string[] = []
  if (!ceilingExceeded) {
    for (const skill of nonBaselineSkills) {
      const content = skillCache.getSkillContent(skill)
      if (content !== undefined) {
        injectedBlocks.push(buildBlock(skill, content))
      }
    }
  } else {
    for (const skill of nonBaselineSkills) {
      skillsDropped.push(skill)
    }
  }

  if (injectedBlocks.length === 0) {
    return {
      injected: false,
      ceilingExceeded,
      prompt: originalPrompt,
      skillsDropped,
    }
  }

  const injectedContent = injectedBlocks.join('\n\n') + '\n\n'
  const prompt = originalPrompt + injectedContent

  return {
    injected: true,
    ceilingExceeded,
    prompt,
    skillsDropped,
  }
}
