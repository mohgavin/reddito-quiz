# How to Run This Quiz Website — A Guide for Total Beginners

Welcome! 👋 You do **not** need to know anything about programming. Just follow
the steps and copy‑paste the commands **exactly** as they are written.

This folder contains a small website that looks like a Reddit page with a quiz
you can play. There are **two ways** to use it. Pick whichever you like.

| Method | What you do | Time | Best for |
|--------|-------------|------|----------|
| **A — Super easy** | Double‑click a file | 10 seconds | Just wanting to see/play it |
| **B — Run it like a real site** | Install 2 free programs once, then one command | ~10 min | Sharing it with your phone, learning |

---

## Method A — The 10‑second way (nothing to install)

1. Open this folder.
2. Open the folder named **`public`** inside it.
3. **Double‑click the file named `index.html`.**
4. It opens in your web browser. 🎉 That's it — you can play the quiz.

> If it opens in the wrong program (like a text editor), right‑click
> `index.html` → **Open with** → choose your web browser (Chrome, Edge,
> Firefox, Safari…).

**Good to know**
- The quiz works completely: click **Start quiz**, answer, and see your score.
- One small thing: a special "pixel" font is downloaded from the internet. If
  you are offline, the page still works — it just uses a normal font instead.

---

## Method B — Run it like a real website

This makes the site available at an address (like `http://localhost:3000`)
that you can also open from your phone. You only install things **once**.

There are 3 stages:
1. Install **Node.js** (the "engine").
2. Install **Bun** (the "tool that fetches the pieces").
3. Start the website with **two commands**.

> Don't worry about what these words mean — just do the steps.

### Stage 1 — Install Node.js

Go to **https://nodejs.org** and download the **LTS** version (the big button),
then install it like any normal program:

- **Windows:** Download the `.msi` file → double‑click it → **Next → Next → Finish**.
- **macOS:** Download the `.pkg` file → double‑click it → **Continue → Install**.
- **Linux / Raspberry Pi:** Open a terminal (see below) and paste these two lines,
  pressing **Enter** after each:
  ```bash
  sudo apt update
  sudo apt install -y nodejs npm
  ```

### Stage 2 — Install Bun

Bun is one more small free program. How you install it depends on your computer:

- **Windows:** Click **Start**, type `PowerShell`, open it, then copy‑paste this
  line and press **Enter**:
  ```powershell
  powershell -c "irm bun.sh/install.ps1 | iex"
  ```
- **macOS / Linux / Raspberry Pi:** Open a **Terminal** (see below), copy‑paste
  this line and press **Enter**:
  ```bash
  curl -fsSL https://bun.sh/install | bash
  ```

**After installing Bun, close that window and open a new one.** (This is
important — it lets the computer "find" the new program.)

### How to open a Terminal / Command Prompt

- **Windows:** Click **Start**, type `cmd` (or `PowerShell`), and open it.
- **macOS:** Press **⌘ + Space**, type `Terminal`, and open it.
- **Linux / Raspberry Pi:** Right‑click on the desktop or in a folder and choose
  **Open in Terminal** (or press **Ctrl + Alt + T**).

### Check that it worked (optional but helpful)

In the terminal, type each line and press **Enter**:
```bash
node -v
bun -v
```
If you see version numbers (like `v20.11.0` and `1.1.0`), you're ready. 🎉
If instead you see `command not found`, just close the terminal, open a new one,
and try again.

### Stage 3 — Start the website

1. **Open a terminal *inside this folder*.**
   - **Windows:** Open this folder in File Explorer, click the address bar at the
     top, type `cmd`, and press **Enter**.
   - **macOS:** Right‑click this folder in **Finder** → **Services** →
     **New Terminal at Folder**.
   - **Linux / Raspberry Pi:** Right‑click inside this folder → **Open in Terminal**.

2. **Type the first command** and press **Enter** (this downloads the pieces the
   website needs — you only do this the first time):
   ```bash
   bun install
   ```

3. **Type the second command** and press **Enter** (this starts the website):
   ```bash
   bun start
   ```

   You should see a line like:
   ```
   reddito-quiz running at http://0.0.0.0:3000
   ```

4. **Leave this window open.** The website only works while this is running.

### Open the website

Open your web browser and go to:

**http://localhost:3000**

You should see the quiz page. 🎉

### Stop the website

Go back to the terminal window and press **Ctrl + C** (hold Ctrl, press C). The
website stops. You can start it again later with just `bun start`.

---

## Open it on your phone or another device (optional)

If your phone is on the **same Wi‑Fi** as this computer:

1. Find this computer's address:
   - **Linux / Raspberry Pi:** in the terminal, type `hostname -I` and press Enter.
   - **Windows:** type `ipconfig` and look for "IPv4 Address".
   - **macOS:** type `ipconfig getifaddr en0` and press Enter.
2. On your phone's browser, go to `http://THAT-NUMBER:3000`
   (for example `http://192.168.1.25:3000`).

---

## Something not working? (Common fixes)

| Problem you see | What to do |
|---|---|
| `bun: command not found` | Close the terminal and open a **new** one (Bun was just installed). |
| `node: command not found` | Node.js isn't installed yet — redo **Stage 1**. |
| `Port 3000 is already in use` | Something else is using that number. Run `PORT=8080 bun start` instead, then open **http://localhost:8080**. |
| The page is blank or has no colours | Make sure the terminal is **still running** (you didn't close it), then reload the page. |
| The page looks "broken" with plain text | You probably opened `index.html` in a text editor. Use a **web browser** (see Method A). |
| Nothing happens when I press Enter | Click on the terminal window first so it is "focused", then try again. |

**To stop the website at any time:** click the terminal and press **Ctrl + C**.

---

## Tiny dictionary (the words you saw)

- **Terminal / Command Prompt / PowerShell** — the plain window where you type
  commands. Nothing scary happens unless you type something and press Enter.
- **Command** — one line of text you type, then press **Enter** to run it.
- **Folder** — the same as a "directory": a container for files.
- **`localhost`** — means "this computer". `http://localhost:3000` = "the website
  running on this computer, at door number 3000".
- **Port** — a number (like 3000) that acts like a door number so the computer
  knows which program you mean.
- **`bun install`** — downloads the little libraries the website needs. Run once.
- **`bun start`** — turns the website on.

That's everything. Enjoy the quiz! 🎮
