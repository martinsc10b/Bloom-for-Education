# Bloom prototype

A clickable prototype of **Bloom**, a chat-first student log for schools.
Teachers say what they noticed, Bloom drafts the note and a respectful message for the family,
an advisor approves it, and each student's log shows patterns and a suggested goal.

> Sample data only. Every student is invented. Nothing is stored or sent.

## Try it

- Open `index.html` in a browser, or
- Run a local server: `npx serve .` and open the URL it prints.

## The three views

| Tab | Who | What happens |
|---|---|---|
| 1. Teacher logs | Teacher | Type or tap an example. Bloom finds the student, asks only for what is missing (which student, when), and drafts the log and the family message. |
| 2. Advisor approves | Advisor | Review the queue, edit the family message if needed, approve. |
| 3. Student log | Advisor / school | Timeline per student. When the same kind of issue appears 2+ times, Bloom shows the pattern and suggests one goal. |

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure |
| `styles.css` | Bloom brand styles (light and dark) |
| `data.js` | Sample roster, school day, kinds of logs, seed history |
| `app.js` | Chat flow, rules-based parser, advisor queue, student log |
| `assets/` | Logo, chat mark, Switzer font |

## How the parser works (no AI in this version)

- **Student:** matches first or full names against the roster; asks when a name is ambiguous.
- **When:** "3rd period", "lunch", "arrival", "advisory", "dismissal"; otherwise offers the day's schedule.
- **Type:** keywords for homework/materials, behavior, attendance, good news.
- **Family message:** a template, with harsh wording softened ("rude" → "disrespectful").

To change the sample school, edit `data.js`.

## Publish with GitHub Pages

1. Push this folder to a repository on GitHub (branch `main`).
2. In the repo: **Settings → Pages → Source: GitHub Actions**.
3. The workflow in `.github/workflows/pages.yml` deploys on every push.
   The site appears at `https://<user-or-org>.github.io/<repo>/`.

## Next steps

- Replace the rules-based parser with an AI call behind a small API.
- Real roster and schedule from the school's system.
- Spanish version for families.
