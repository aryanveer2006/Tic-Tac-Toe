from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

# Initialize empty board
board = [""] * 9
current_player = "X"

@app.route("/")
def index():
    return render_template("index.html")

@app.route("/move", methods=["POST"])
def move():
    global board, current_player

    data = request.json
    index = data.get("index")

    if board[index] == "":
        board[index] = current_player
        
        # Check for winner
        winner = check_winner()
        
        # Switch players
        current_player = "O" if current_player == "X" else "X"

        return jsonify({"board": board, "winner": winner})
    
    return jsonify({"error": "Invalid move"}), 400

@app.route("/reset", methods=["POST"])
def reset():
    global board, current_player
    board = [""] * 9
    current_player = "X"
    return jsonify({"message": "Game reset"})

def check_winner():
    wins = [
        [0,1,2], [3,4,5], [6,7,8],    # Rows
        [0,3,6], [1,4,7], [2,5,8],    # Columns
        [0,4,8], [2,4,6]              # Diagonals
    ]

    for a, b, c in wins:
        if board[a] == board[b] == board[c] != "":
            return board[a]
    
    if "" not in board:
        return "Draw"
    
    return None

if __name__ == "__main__":
    app.run(debug=True)
