# blog-next

Source of guidosantillan.com. Deployed by Netlify from `main`.

- **This repo is public.** Nothing from `~/Documents/dev/brave-new-world` goes here beyond what the CV and LinkedIn already say publicly.
- Never push. Guido pushes.

## Agent skills

### Issue tracker

Local markdown, never published: one folder per feature under `.scratch/`, a gitignored link to `~/Documents/dev/brave-new-world/site/`, where the specs, tickets, research and decisions are committed (`docs/adr/0002`). If the link is missing: `ln -s ~/Documents/dev/brave-new-world/site .scratch`. See `docs/agents/issue-tracker.md`.

### Triage labels

The five default roles, written as a `Status:` line in each issue file. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root, created when first needed. See `docs/agents/domain.md`.
