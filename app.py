from flask import Flask, render_template, request, jsonify, session
from game import computer_choice, get_winner, EMOJI

app = Flask(__name__)
app.secret_key = "rps-game-secret"


def fresh_scores():
    return {"p1": 0, "p2": 0, "ties": 0}


@app.route("/")
def index():
    session.clear()
    return render_template("index.html")


@app.route("/play", methods=["POST"])
def play():
    data = request.get_json()
    mode = data.get("mode")       # "solo" or "versus"
    p1_choice = data.get("p1")    # rock / paper / scissors
    p2_choice = data.get("p2")    # only used in versus mode

    if mode == "solo":
        p2_choice = computer_choice()

    if p1_choice not in ["rock", "paper", "scissors"]:
        return jsonify({"error": "Invalid choice"}), 400
    if p2_choice not in ["rock", "paper", "scissors"]:
        return jsonify({"error": "Invalid choice for player 2"}), 400

    winner = get_winner(p1_choice, p2_choice)

    # Update session scores
    scores = session.get("scores", fresh_scores())
    if winner == "p1":
        scores["p1"] += 1
    elif winner == "p2":
        scores["p2"] += 1
    else:
        scores["ties"] += 1
    session["scores"] = scores

    return jsonify({
        "p1": p1_choice,
        "p2": p2_choice,
        "p1_emoji": EMOJI[p1_choice],
        "p2_emoji": EMOJI[p2_choice],
        "winner": winner,
        "scores": scores,
    })


@app.route("/reset", methods=["POST"])
def reset():
    session["scores"] = fresh_scores()
    return jsonify({"scores": fresh_scores()})


if __name__ == "__main__":
    app.run(debug=True)
