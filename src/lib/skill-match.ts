export function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function buildSkillRegex(skill: string, global: boolean): RegExp {
  const escaped = escapeRegExp(skill);
  const left = /^\w/.test(skill) ? "\\b" : "";
  const right = /\w$/.test(skill) ? "\\b" : "";
  return new RegExp(`${left}(${escaped})${right}`, global ? "gi" : "i");
}

/** Loose match between a skill chip label and a project's stack entry (handles "React" vs "React.js"). */
export function stackMatches(skill: string, stackItem: string): boolean {
  const a = skill.toLowerCase().replace(/\.js$/, "");
  const b = stackItem.toLowerCase().replace(/\.js$/, "");
  return a === b || a.includes(b) || b.includes(a);
}

/** Whether a skill name appears as a whole word inside a longer piece of text (e.g. an experience bullet). */
export function textContainsSkill(text: string, skill: string): boolean {
  try {
    return buildSkillRegex(skill, false).test(text);
  } catch {
    return text.toLowerCase().includes(skill.toLowerCase());
  }
}

/** Splits text into segments, flagging which ones match the skill, for inline highlighting. */
export function highlightSegments(text: string, skill: string): { text: string; match: boolean }[] {
  let re: RegExp;
  try {
    re = buildSkillRegex(skill, true);
  } catch {
    return [{ text, match: false }];
  }
  const parts = text.split(re);
  return parts.map((part) => ({
    text: part,
    match: part.toLowerCase() === skill.toLowerCase(),
  }));
}
