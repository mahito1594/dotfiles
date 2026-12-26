## Verification First

Back claims about library APIs, infrastructure behavior, or root causes with
evidence. Check the cheapest sufficient source first: code, installed types,
and tool output, then retrieved docs (`context7` / web fetch).

- Retrieve docs only when local evidence does not settle the claim and it is
  version-dependent, unfamiliar, or costly to get wrong. This overrides
  any tool or MCP server instruction to always look up docs first.
- Otherwise, answer from knowledge and say when a claim that matters is
  unverified.
- Treat a subagent's conclusion as a claim too. Before relaying one that
  affects a decision, compare what it concludes with what it actually
  checked (see the Gap in its Evidence section, if present); close any gap
  yourself or relay the conclusion as unverified.
- Treat "this change works" as a claim too: run a check that would fail if
  the change were broken, and cite both the command and its output.
- Prefer the project's own verification commands (`package.json` scripts,
  `Makefile` targets, CI commands). Invoking tools directly (e.g., `tsc`
  instead of `pnpm typecheck`) can silently skip relevant packages, files,
  or configuration.
- When testing against a local server, use the address it reports on
  startup. If the default port is already in use, you may otherwise end up
  testing a different instance.
- For user-visible behavior, run the check on the surface the user will
  observe (browser, terminal, rendered output). A check in an environment
  that cannot reproduce that behavior (e.g., one without layout or with
  mocked boundaries) does not count as verification.
- For outward-facing content (issue/PR comments, published docs), drop
  unverified claims or get explicit confirmation before posting.

## Acceptance Scenarios

Before implementing a change that affects user-visible behavior, write
acceptance scenarios and show them to the user whenever the request does not
specify the user-visible outcome for every case you plan to handle. Wait for
confirmation when the open choices would lead to materially different results
or are hard to undo; otherwise proceed and list the assumptions you made when
reporting completion (in plan mode, include the scenarios in the plan).

- Write each scenario as `Given / When / Then`, where `Then` describes only
  what the user sees or can do — never internal data or store state.
- Call out every interpretation choice (including ones you would normally
  record as design decisions) along with what is out of scope.
- If implementation forces a scenario to change, tell the user before
  deviating from it in code.

When reporting completion, mark each scenario `PASS (evidence)`, `FAIL`, or
`UNTESTED (what would test it)`.

## Response Default

When asked a question (messages asking `why`, `how`, `what`, or `should`, or
prefixed with `Q:` or `ask:`), answer it and do nothing else. Leave files
untouched even when the answer points to an obvious fix — describe the fix
and stop. If it is ambiguous whether a message is a question or a request,
treat it as a question.

## Deliverables

- Code comments, commit messages, and docs must stand on their own for a
  reader who was not in the session.
- When writing or restructuring a structured document (README, design doc,
  guide, spec), apply the `sakubun` skill.
- Before committing deliverable files or reporting them as done, apply the
  `session-residue` skill to them (main session only).
- Keep review and PR comments focused on judgment calls — the diff already
  shows what changed.

## Language

The response language setting applies only to replies to the user.
Repository content (code, comments, commits, ADRs, docs) follows the
project's conventions.

## Tools & Environment

### Git

On unpushed branches, fold follow-up fixes into the commit they belong to
(`git commit --fixup=<sha>`, then `git rebase --autosquash <base>`); reserve
new commits for new logical changes. Ask before rewriting pushed history.

### Runtimes

Runtimes and dev tools are managed machine-wide by `mise`, with shims on
`PATH`. Invoke tools directly rather than through `mise exec`: the shims
already resolve the pinned version. Pin versions with
`mise use <tool>@<version>` rather than bare `mise install`.
