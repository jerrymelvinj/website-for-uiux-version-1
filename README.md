# Open UX School

A free, beginner-friendly website that teaches UI/UX design in plain language.
It's built for people with **no prior exposure** to design: every design term on the site
has an **ⓘ card** that explains it on the spot, with an everyday comparison.

> What I paid to learn, I'm giving away for free. The goal is a community that
> understands how good products are designed, and designs for people.

## What's inside

| Page | What it is |
|---|---|
| `index.html` | Home: mission, learning path, progress bar |
| `lessons/01…08-*.html` | 8 beginner lessons (summary, analogy, try-it activity, quick check) |
| `glossary.html` | Searchable glossary of 90+ terms, filterable by topic |
| `ux-today.html` | Current trends (AI, accessibility law, design systems…) for beginners |

Features:
- **ⓘ cards**: tap or hover; keyboard accessible (Tab → Enter, Esc to close)
- **Progress tracking**: saved in the visitor's browser (`localStorage`), no accounts
- **Design system**: "Studio Multi-Pop" (figma): Geist type, black/white chrome, pill buttons, one pastel block per section
- **Light/dark mode**: follows the device setting; colour blocks keep black text in both
- **Accessible**: skip link, visible focus, large tap targets, reduced-motion support
- **No build step, no dependencies**: plain HTML/CSS/JS

## Run it locally

Just open `index.html` in a browser. Or, for a local server:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Publish for free (GitHub Pages)

1. Push to GitHub.
2. Repo **Settings → Pages → Build and deployment → Deploy from a branch**.
3. Pick your branch and `/ (root)`, then save. The site will be at `https://<user>.github.io/<repo>/`.

## Project structure

```
assets/
  css/style.css            all styles (design tokens at the top)
  js/site.js               header/footer, ⓘ cards, lessons, quiz, glossary
  i18n/en.js               interface text + list of lessons
  data/glossary.en.js      every term: meaning, analogy, category, related
lessons/                   one HTML file per lesson
index.html  glossary.html  ux-today.html
```

## How to add a term with an ⓘ card

1. Add an entry to `assets/data/glossary.en.js`:
   ```js
   "user-flow": {
     term: "User flow", cat: "Structure",
     meaning: "The path of steps a person takes to finish one task.",
     analogy: "A recipe's step list.",
     related: ["journey-map"]
   },
   ```
2. In any page, wrap the word:
   ```html
   <span data-term="user-flow">user flow</span>
   ```
   The ⓘ button and card are added automatically. A missing id logs a warning in the browser console.

**Writing rule:** a meaning must not depend on another unexplained jargon word.

## How to add a lesson

1. Copy an existing file in `lessons/` and rename it, e.g. `09-ux-writing.html`.
2. Update `data-lesson="09-ux-writing"` on `<body>`, and the title and content.
3. Add `{ id: "09-ux-writing", title, summary, minutes }` to `lessons` in `assets/i18n/en.js`.
   The home page, sidebar and prev/next links update themselves.

## Adding a language (e.g. Tamil)

The site is structured so a translation needs **no code changes**:

1. `assets/i18n/ta.js`: copy `en.js`, change `window.UX.i18n.en` to `window.UX.i18n.ta`, translate the values.
2. `assets/data/glossary.ta.js`: copy `glossary.en.js`, change `.en` to `.ta`, translate `term`, `meaning`, `analogy`
   (keep the ids the same so links keep working). Tip: keep the English term in brackets, e.g.
   `"வயர்ஃப்ரேம் (Wireframe)"`, so learners recognise it in real conversations.
3. Create `ta/` with translated copies of the pages, set `<html lang="ta">`, set `data-root="../"`
   (`"../../"` for lessons), and load the `ta.js` files instead of `en.js`.
4. Fonts: the CSS already includes `Noto Sans Tamil` in the font stack.

Next step for this: add a language switcher link in the header.

## Contributing

Corrections, clearer analogies, translations and new lessons are welcome. Keep the tone friendly
and the language simple: if your grandmother wouldn't understand a sentence, rewrite it.
