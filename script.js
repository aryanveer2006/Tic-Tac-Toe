function makeMove(index) {
    fetch("/move", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ index: index })
    })
    .then(res => res.json())
    .then(data => {
        if (data.board) {
            updateBoard(data.board);

            if (data.winner) {
                highlightWinner(data.winner, data.board);
                document.getElementById("status").innerText =
                    data.winner === "Draw" ? "It's a Draw!" : `${data.winner} Wins!`;
            }
        }
    });
}

function updateBoard(board) {
    let cells = document.querySelectorAll(".cell");
    board.forEach((value, i) => {
        cells[i].innerText = value;

        // Add glow based on X or O
        cells[i].classList.remove("x", "o");
        if (value === "X") cells[i].classList.add("x");
        if (value === "O") cells[i].classList.add("o");
    });
}

function highlightWinner(winner, board) {
    if (winner === "Draw") return;

    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],     // rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8],     // columns
        [0, 4, 8], [2, 4, 6]                 // diagonals
    ];

    const cells = document.querySelectorAll(".cell");

    winPatterns.forEach(pattern => {
        const [a, b, c] = pattern;

        if (board[a] === winner && board[b] === winner && board[c] === winner) {
            cells[a].classList.add("win");
            cells[b].classList.add("win");
            cells[c].classList.add("win");
        }
    });
}

function resetGame() {
    fetch("/reset", { method: "POST" })
    .then(() => {
        let cells = document.querySelectorAll(".cell");
        cells.forEach(cell => {
            cell.innerText = "";
            cell.classList.remove("x", "o", "win");
        });
        document.getElementById("status").innerText = "";
    });
}
