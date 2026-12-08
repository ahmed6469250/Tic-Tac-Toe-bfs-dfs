/*
BFS visits boards level by level using a queue. DFS follows one path as far as possible using a stack before going back.

The visited Set prevents the same board from being counted more than once. It stores each board as a JSON string.
*/

// BFS and DFS for Tic-Tac-Toe boards.
// A board is an array of 9 values: "x", "o", or null.

const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6]
];

function getNextPlayer(board) {
  const xCount = board.filter(cell => cell === "x").length;
  const oCount = board.filter(cell => cell === "o").length;
  return xCount === oCount ? "x" : "o";
}

function getNextState(board, player) {
  const states = [];

  for (let i = 0; i < 9; i++) {
    if (board[i] === null) {
      const nextBoard = board.slice();
      nextBoard[i] = player;
      states.push(nextBoard);
    }
  }

  return states;
}

function getWinner(board) {
  for (const [a, b, c] of winningLines) {
    if (board[a] !== null && board[a] === board[b] && board[b] === board[c]) {
      return board[a];
    }
  }
  return null;
}

function isGameOver(board) {
  return getWinner(board) !== null || board.every(cell => cell !== null);
}

function bfs(startBoard) {
  const queue = [startBoard.slice()];
  const visited = new Set();
  let head = 0;

  while (head < queue.length) {
    const board = queue[head++];
    const key = JSON.stringify(board);

    if (visited.has(key)) continue;
    visited.add(key);

    if (isGameOver(board)) continue;

    const player = getNextPlayer(board);
    queue.push(...getNextState(board, player));
  }

  return visited.size;
}

function dfs(startBoard) {
  const stack = [startBoard.slice()];
  const visited = new Set();

  while (stack.length > 0) {
    const board = stack.pop();
    const key = JSON.stringify(board);

    if (visited.has(key)) continue;
    visited.add(key);

    if (isGameOver(board)) continue;

    const player = getNextPlayer(board);
    stack.push(...getNextState(board, player));
  }

  return visited.size;
}

if (typeof window === "undefined") {
  const empty = Array(9).fill(null);
  const sample = ["x", "x", null, null, "o", "o", null, null, null];
  console.log("Empty:", bfs(empty), dfs(empty));
  console.log("Sample:", bfs(sample), dfs(sample));
}
