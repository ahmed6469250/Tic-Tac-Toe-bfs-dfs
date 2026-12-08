const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let board = Array(9).fill(null);
let currentPlayer = "X";
let gameStarted = false;
let gameOver = false;
let moveHistory = [];
let hintIndex = null;
let lastResult = null;

const scores = { X: 0, O: 0, draws: 0 };

function renderBoard() {
  cells.forEach((cell, index) => {
    cell.textContent = board[index] || "";
    cell.classList.toggle("hint", index === hintIndex);
    cell.disabled = !gameStarted || gameOver || board[index] !== null;
  });

  document.getElementById("x-score").textContent = scores.X;
  document.getElementById("o-score").textContent = scores.O;
  document.getElementById("draw-score").textContent = scores.draws;
}

function startGame() {
  board = Array(9).fill(null);
  currentPlayer = "X";
  gameStarted = true;
  gameOver = false;
  moveHistory = [];
  hintIndex = null;
  lastResult = null;
  statusText.textContent = "X's turn";
  renderBoard();
}

function getWinner(playerBoard) {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  for (const [a, b, c] of lines) {
    if (playerBoard[a] && playerBoard[a] === playerBoard[b] && playerBoard[b] === playerBoard[c]) {
      return playerBoard[a];
    }
  }
  return null;
}

function makeMove(index) {
  if (!gameStarted || gameOver || board[index] !== null) return;

  moveHistory.push(board.slice());
  board[index] = currentPlayer;
  hintIndex = null;

  const winner = getWinner(board);
  if (winner) {
    gameOver = true;
    lastResult = winner;
    scores[winner]++;
    statusText.textContent = winner + " wins!";
  } else if (board.every(cell => cell !== null)) {
    gameOver = true;
    lastResult = "draw";
    scores.draws++;
    statusText.textContent = "It's a draw!";
  } else {
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = currentPlayer + "'s turn";
  }

  renderBoard();
}

cells.forEach(cell => {
  cell.addEventListener("click", () => makeMove(Number(cell.dataset.index)));
});

document.getElementById("start").addEventListener("click", startGame);
document.getElementById("restart").addEventListener("click", startGame);

// Feature 1: Undo the last move.
document.getElementById("undo").addEventListener("click", () => {
  if (!gameStarted || moveHistory.length === 0) return;

  if (lastResult === "X" || lastResult === "O") scores[lastResult]--;
  if (lastResult === "draw") scores.draws--;

  board = moveHistory.pop();
  gameOver = false;
  lastResult = null;
  hintIndex = null;

  const xCount = board.filter(cell => cell === "X").length;
  const oCount = board.filter(cell => cell === "O").length;
  currentPlayer = xCount === oCount ? "X" : "O";
  statusText.textContent = currentPlayer + "'s turn";
  renderBoard();
});

// Feature 2: Give a simple hint: win if possible, block if needed, otherwise use the first open square.
document.getElementById("hint").addEventListener("click", () => {
  if (!gameStarted || gameOver) return;

  const opponent = currentPlayer === "X" ? "O" : "X";
  hintIndex = findWinningMove(currentPlayer);
  if (hintIndex === null) hintIndex = findWinningMove(opponent);
  if (hintIndex === null) hintIndex = board.findIndex(cell => cell === null);

  if (hintIndex !== -1 && hintIndex !== null) {
    statusText.textContent = "Hint: try the highlighted square.";
  }
  renderBoard();
});

function findWinningMove(player) {
  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      board[i] = player;
      const winner = getWinner(board);
      board[i] = null;
      if (winner === player) return i;
    }
  }
  return null;
}

// Convert the game's X/O board to the lowercase format used by the BFS/DFS starter code.
function convertBoard() {
  return board.map(cell => cell === "X" ? "x" : cell === "O" ? "o" : null);
}

document.getElementById("run-bfs").addEventListener("click", () => {
  document.getElementById("bfs-count").textContent = bfs(convertBoard());
});

document.getElementById("run-dfs").addEventListener("click", () => {
  document.getElementById("dfs-count").textContent = dfs(convertBoard());
});

renderBoard();
