class GameState {
  constructor() {
    this.reset();
  }
  reset() {
    this.board = [["", "", ""], ["", "", ""], ["", "", ""]];
    this.count = 0;
    this.whichPlayer = "X";
  }
  makeMove(row, col) {
    if (this.board[row][col] !== "") return;
    this.board[row][col] = this.whichPlayer;
    this.count++;
    this.whichPlayer = this.whichPlayer === "X" ? "O" : "X";
  }
  checkWinner() {
    const b = this.board;
    for (let i = 0; i < 3; i++) {
      if (b[i][0] && b[i][0] === b[i][1] && b[i][1] === b[i][2]) return b[i][0];
      if (b[0][i] && b[0][i] === b[1][i] && b[1][i] === b[2][i]) return b[0][i];
    }
    if (b[0][0] && b[0][0] === b[1][1] && b[1][1] === b[2][2]) return b[0][0];
    if (b[0][2] && b[0][2] === b[1][1] && b[1][1] === b[2][0]) return b[0][2];
    return null;
  }
  getCurrentPlayer() { return this.whichPlayer; }
  getBoard() { return this.board; }
  getCount() { return this.count; }
}

function toSearchBoard(board2D) {
  return board2D.flat().map(cell => cell === "" ? null : cell.toLowerCase());
}

const game = new GameState();
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const moves = [];
const scores = { X: 0, O: 0, draw: 0 };
let started = false;
let over = false;
let result = null;
let hint = -1;

function render() {
  cells.forEach((cell, i) => {
    cell.textContent = game.board[Math.floor(i / 3)][i % 3];
    cell.disabled = !started || over || cell.textContent !== "";
    cell.classList.toggle("hint", i === hint);
  });
  document.getElementById("x-score").textContent = scores.X;
  document.getElementById("o-score").textContent = scores.O;
  document.getElementById("draw-score").textContent = scores.draw;
}

function start() {
  game.reset();
  moves.length = 0;
  started = true;
  over = false;
  result = null;
  hint = -1;
  statusText.textContent = "Turn: X";
  render();
}

cells.forEach((cell, i) => cell.onclick = () => {
  const row = Math.floor(i / 3), col = i % 3;
  if (!started || over || game.board[row][col] !== "") return;
  moves.push({row, col, player: game.getCurrentPlayer()});
  game.makeMove(row, col);
  hint = -1;
  const winner = game.checkWinner();
  if (winner || game.getCount() === 9) {
    over = true;
    result = winner || "draw";
    scores[result]++;
    statusText.textContent = winner ? winner + " wins" : "Draw";
  } else {
    statusText.textContent = "Turn: " + game.getCurrentPlayer();
  }
  render();
});

document.getElementById("start").onclick = start;
document.getElementById("restart").onclick = start;

document.getElementById("undo").onclick = () => {
  if (!moves.length) return;
  const move = moves.pop();
  game.board[move.row][move.col] = "";
  game.count--;
  game.whichPlayer = move.player;
  if (result) scores[result] = Math.max(0, scores[result] - 1);
  result = null;
  over = false;
  hint = -1;
  statusText.textContent = "Turn: " + game.getCurrentPlayer();
  render();
};

document.getElementById("reset-scores").onclick = () => {
  scores.X = scores.O = scores.draw = 0;
  result = null;
  render();
};

function bfsHint(board) {
  const player = getNextPlayer(board);
  const queue = [{board, first: -1}];
  const visited = new Set();
  let head = 0;
  while (head < queue.length) {
    const state = queue[head++];
    const key = JSON.stringify(state.board);
    if (visited.has(key)) continue;
    visited.add(key);
    if (getWinner(state.board) === player) return state.first;
    if (isGameOver(state.board)) continue;
    for (const next of getNextState(state.board, getNextPlayer(state.board))) {
      const index = next.findIndex((cell, i) => cell !== state.board[i]);
      queue.push({board: next, first: state.first === -1 ? index : state.first});
    }
  }
  return -1;
}

document.getElementById("hint").onclick = () => {
  if (!started || over) return;
  hint = bfsHint(toSearchBoard(game.getBoard()));
  statusText.textContent = hint === -1 ? "No win reachable" : "Try the highlighted square";
  render();
};

document.getElementById("run-bfs").onclick = () => {
  document.getElementById("bfs-count").textContent = bfs(toSearchBoard(game.getBoard()));
};
document.getElementById("run-dfs").onclick = () => {
  document.getElementById("dfs-count").textContent = dfs(toSearchBoard(game.getBoard()));
};
render();
