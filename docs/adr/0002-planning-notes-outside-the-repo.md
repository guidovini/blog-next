# Planning notes live outside this repo

Specs, tickets, research and the decisions behind the site's content live in a private repo, at `~/Documents/dev/brave-new-world/site/`. Here `.scratch/` is a gitignored link to that folder, so the issue-tracker skills still find them at `.scratch/<feature>/`.

This repo is public. The Stage 2 research quotes other people's websites, and the content decisions draw on private career notes; neither belongs in a public repo. They were committed here once and removed from history on 2026-12-15.

## Considered options

- **Commit `.scratch/` here.** Simplest, but publishes the research and the reasoning behind every claim.
- **Gitignore it with no backup.** Private, but one lost laptop loses every decision.

## Consequences

- Decisions that future work needs live in `site/stage-*/spec.md` there; read them before changing the site's copy.
- A fresh clone has no `.scratch/` until the link is made (see `AGENTS.md`).
