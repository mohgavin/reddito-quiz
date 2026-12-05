# reddito-quiz

A static, dark-mode replica of a Reddit **r/indonesia** community page that hosts a
**Krillion-style Daily Quiz** inside the big white box.

> 🟢 **New to programming?** You don't need to understand any of the rest of this
> file. Just open **[HOW-TO-RUN.md](HOW-TO-RUN.md)** — it explains everything in
> plain language, step by step.

- Runtime: **Node.js**
- Package manager: **Bun**
- Data: fully static (no database, no network calls)

## What's inside

```
reddito-quiz/
├─ package.json          # scripts + the one dependency (express)
├─ server.js             # tiny Node static server (Express)
└─ public/
   ├─ index.html         # Reddit r/indonesia layout
   ├─ styles.css         # dark Reddit theme
   ├─ app.js             # page chrome (Join toggle, etc.)
   ├─ quiz-data.js       # the question bank (static)
   └─ quiz.js            # the daily-quiz engine
```

## The quiz mechanism

The white box is a self-contained, dependency-free quiz:

1. **Start screen** — date, number of questions, pass threshold.
2. **Question screen** — progress bar, question counter, live score, 4 options.
   - Picking an answer instantly locks the question, marks the correct answer
     green and a wrong pick red, and shows a short explanation.
3. **Results screen** — score, accuracy, pass/fail, a full answer review,
   and **Play again** / **Back to start** buttons.

Everything is driven by `window.QUIZ_QUESTIONS` in `public/quiz-data.js`.
Edit that array to change the questions — no other code changes needed.

### Look & feel

The white box (and everything inside it) uses a **retro pixel-art / 8-bit theme**:
chunky black borders, hard offset "pixel" shadows, square corners, a dithered
paper background, and the **"Press Start 2P"** pixel font (loaded from Google
Fonts with a `monospace` fallback). Theme tokens live in `:root` as `--px-*`.

### Cute mascot

A little pixel mascot sits in the top-right of the white box. It idles with a
gentle bob and blink, then reacts to every answer:

- **Correct** → it hops and happy-eyes (`^ ^`), and hearts/stars burst out.
- **Wrong** → it shakes and frowns, sheds a tear, and sweat/`!` marks fly out.

The mascot is plain inline SVG (no images) toggled by `.is-happy` / `.is-sad`
classes; `quiz.js` (`setMood`, `burst`, `react`) drives it.

## Requirements

- Node.js >= 18 (tested on v26)
- Bun (for dependency management)

## Install & run

```bash
# install dependencies with Bun
bun install

# run the server with Node
bun start          # -> node server.js
# ...or with Bun's runtime
bun run serve      # -> bun server.js

# development (auto-reload)
bun run dev        # -> bun --watch server.js
```

Then open http://localhost:3000 (change with `PORT=8080 bun start`).

Health check: http://localhost:3000/healthz

## Notes

- Intentionally **not hyperlinked everywhere** — the page is a visual replica,
  so links are inert buttons/chips.
- No database is used; the quiz questions are hard-coded for now.
- The white box **hugs its content** (it is never stretched to fill the
  viewport), and `quiz.js` auto-scales the quiz down (`transform: scale`)
  only when space is tight — re-fitting on window resize. So the quiz never
  scrolls and never grows into a giant empty box.
