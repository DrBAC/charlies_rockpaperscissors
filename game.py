import random

CHOICES = ["rock", "paper", "scissors"]

BEATS = {
    "rock": "scissors",
    "paper": "rock",
    "scissors": "paper",
}

EMOJI = {
    "rock": "🪨",
    "paper": "📄",
    "scissors": "✂️",
}


def computer_choice():
    return random.choice(CHOICES)


def get_winner(p1: str, p2: str) -> str:
    """Return 'p1', 'p2', or 'tie'."""
    if p1 == p2:
        return "tie"
    if BEATS[p1] == p2:
        return "p1"
    return "p2"
