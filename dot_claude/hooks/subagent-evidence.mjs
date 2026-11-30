#!/usr/bin/env node
// SubagentStart hook: asks research subagents (Explore, general-purpose) to
// end their report with an Evidence section that separates each conclusion
// from what was actually checked, so the parent agent can see where a
// conclusion reaches beyond its evidence before relaying it to the user.
// The matcher in settings.json limits which agent types receive it; agents
// with their own report format (reviewers, residue-check) are left out.
// Hook input/output fields: https://code.claude.com/docs/en/hooks
//
// The text explains why the section exists, not only its format, so the
// subagent can apply it to conclusions that do not fit the three fields
// neatly. See "Add context to improve performance" in
// https://platform.claude.com/docs/en/build-with-claude/prompt-engineering/claude-prompting-best-practices
import { readFileSync } from "node:fs";

const evidenceText = `The calling agent will act on your report without redoing your work, so its decisions can only be as reliable as what you actually checked. Reports most often mislead when a conclusion goes beyond what was checked — for example, finding no stable release under one package name and concluding that none exists under any name. To make that gap visible, end your report with an Evidence section listing each conclusion the caller may act on:
- Claim: the conclusion as stated.
- Checked: what you ran or read (the command and its output, or a quoted source with its location).
- Gap: what the Claim asserts beyond what was checked (e.g., names, versions, or cases you did not look at), or "none".
A Gap is useful information, not a failure; state it plainly rather than closing it with a guess.`;

const input = JSON.parse(readFileSync(0, "utf8"));
console.log(
  JSON.stringify({
    hookSpecificOutput: {
      hookEventName: input.hook_event_name,
      additionalContext: evidenceText,
    },
  }),
);
