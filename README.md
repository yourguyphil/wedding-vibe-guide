# Vibe Coding Our Wedding Site — Handbook for Mary

A zero-build, aesthetic GitHub Pages handbook made for Mary to vibe code tweaks and `/secret` planning updates on [`yourguyphil/wedding-site`](https://github.com/yourguyphil/wedding-site) using Codex.

## What's Inside

- **`index.html`** — The complete step-by-step illustrated handbook:
  - Big-picture flow & reassurance banner
  - Laptop-ready confirmation (repo, Git, and Codex already set up)
  - Interactive 5-step vibe coding walkthrough with annotated UI mockups & saveable checklist
  - One-click copyable & downloadable Codex Skill (`SKILL.md`)
  - Copy-paste prompt recipes tailored to `/secret`, public copy, styling, and Git sync/undo
  - Safe-to-Play site map (Play Freely / Ask Phil First / Phil's Engine Room)
  - "Stuck? Just Ask the AI!" golden rule & SOS prompts
  - Searchable, filterable Cute Tech Glossary with wedding-themed analogies
- **`styles.css`** — Modern editorial styling harmonized with the wedding site's palette (`Cormorant Garamond` + `Manrope` + Paper/Ivory/Ink/Tea-Pink/Lavender/Tea-Blue).
- **`script.js`** — Zero-dependency interactivity (copy-to-clipboard, `SKILL.md` download, checklist persistence, prompt tabs, live glossary filter).
- **`SKILL.md`** — Standalone copy of Mary's Codex skill.
- **`.nojekyll`** — Ensures GitHub Pages serves static assets cleanly with no build step.

## Publishing to GitHub Pages (30 seconds)

### Option 1: Using GitHub CLI (`gh`)

```bash
# From this directory:
gh repo create yourguyphil/wedding-vibe-guide --public --source=. --remote=origin --push
```

Then enable GitHub Pages:
1. Open **Settings → Pages** in the new repository on GitHub.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Pick **`main`** and **`/ (root)`**, then click **Save**.
4. In ~1 minute, the guide will be live at `https://yourguyphil.github.io/wedding-vibe-guide/`.

### Option 2: Pushing to an existing empty GitHub repo

```bash
git remote add origin https://github.com/yourguyphil/<your-repo-name>.git
git branch -M main
git push -u origin main
```

Then enable **Settings → Pages → Deploy from a branch (`main` / `/ (root)`)**.
