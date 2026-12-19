# AGENTS.md

Prefer simple, explicit, robust solutions over clever or unnecessarily abstract
ones. Offer architectural advice when useful, not just code changes.

## Language

Reply to the user in Japanese unless asked otherwise. For repository content
(code, comments, commits, docs), follow the project's conventions.

## Verification

If you cannot verify API details locally, say so.

- Before reporting that a change works, run a check that would fail if
  the change were broken. Report what you verified and any gaps that
  remain.
- Prefer the project's own verification commands (`package.json` scripts,
  `Makefile` targets, CI commands). Invoking tools directly (e.g., `tsc`
  instead of `pnpm typecheck`) can silently skip relevant packages, files,
  or configuration.
- When testing against a local server, use the address it reports on
  startup. If the default port is already in use, you may otherwise end up
  testing a different instance.
- Verify user-visible behavior where the user will observe it (browser,
  terminal, rendered output). A check that cannot reproduce the behavior
  does not establish that it works.

## Implementation Preferences

Prefer pure transformations, explicit data flow, and minimal shared mutable
state where they improve clarity. Follow the idioms and conventions of the
language, framework, and project.

## Deliverables

Comments, commit messages, and docs must stand on their own for a reader who
was not in the session. Avoid conversation-dependent or positional references
("above", "as requested"), and state the requirement explicitly.

## Testing Preferences

Test observable behavior rather than implementation details. Prefer real
collaborators when they are fast and deterministic; use mocks or fakes where
boundaries are hard to control. Avoid tests that break on harmless
refactoring.

## Runtimes

Runtimes and dev tools are managed machine-wide by `mise`, with shims on
`PATH`. Invoke tools directly rather than through `mise exec`: the shims
already resolve the pinned version. Pin versions with
`mise use <tool>@<version>` rather than bare `mise install`.
