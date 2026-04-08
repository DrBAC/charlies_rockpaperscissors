# Charlie's Rock-Paper-Scissors WebApp

Written here (with some Claude help) is a simple, small Flask-powered Rock Paper Scissors web game built for Charlie.
It has two play modes:

- `1 Player` against the computer
- `2 Players` on the same device with a pass-and-cover flow

The game keeps score in the browser session, includes a theme picker, and reveals the winner with a simple animated showdown screen.

## Features

- Solo mode with random computer choices
- Local two-player mode with hidden handoff between turns
- Running scoreboard for Player 1, Player 2 or Computer, and ties
- Five visual themes: `space`, `ocean`, `forest`, `neon`, and `felt`
- Lightweight Flask backend with a simple JSON API

## Tech Stack

- Python
- Flask
- Vanilla HTML, CSS, and JavaScript

## Project Structure

```text
charlie_game/
├── app.py
├── game.py
├── requirements.txt
├── static/
│   ├── script.js
│   └── style.css
└── templates/
    └── index.html
```

## Getting Started

### 1. Create and activate a virtual environment

```bash
python3 -m venv venv
source venv/bin/activate
```

### 2. Install dependencies

```bash
pip install -r requirements.txt
```

### 3. Run the app

```bash
python3 app.py
```

### 4. Open it in your browser

Visit:

```text
http://127.0.0.1:5000
```

The app runs with Flask debug mode enabled when started directly from `app.py`.

## How To Play

### Solo Mode

1. Choose `1 Player (vs Computer)`.
2. Player 1 picks Rock, Paper, or Scissors.
3. The server generates the computer's move.
4. The winner is shown immediately and the score updates.

### Two-Player Mode

1. Choose `2 Players`.
2. Player 1 makes a choice.
3. The game switches to a cover screen so the device can be handed to Player 2.
4. Player 2 makes a choice.
5. Tap `Reveal!` to show both moves and the round result.

## Game Rules

- Rock beats Scissors
- Paper beats Rock
- Scissors beats Paper
- Matching choices are a tie

## API Overview

The frontend talks to two backend routes:

### `GET /`

Renders the main game page and clears the session for a fresh start.

### `POST /play`

Submits a round.

Example request body for solo mode:

```json
{
  "mode": "solo",
  "p1": "rock"
}
```

Example request body for versus mode:

```json
{
  "mode": "versus",
  "p1": "rock",
  "p2": "scissors"
}
```

Example response:

```json
{
  "p1": "rock",
  "p2": "scissors",
  "p1_emoji": "🪨",
  "p2_emoji": "✂️",
  "winner": "p1",
  "scores": {
    "p1": 1,
    "p2": 0,
    "ties": 0
  }
}
```

### `POST /reset`

Resets the scoreboard stored in the session.

## Notes

- Scores are stored in the Flask session, so they reset when the session is cleared.
- The secret key in `app.py` is hardcoded for local development and should be moved to an environment variable for production use.
- The app currently focuses on local play and does not include automated tests yet.

## Possible Next Improvements

- Add automated tests for `game.py` and the Flask routes
- Move configuration like `secret_key` into environment variables
- Add win streaks, match history, or best-of series support
- Deploy the app to Render, Railway, or another lightweight Flask host
