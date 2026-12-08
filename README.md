# Tic-Tac-Toe with BFS and DFS

## Part 1: Tic-Tac-Toe

This project completes the class starter code using HTML, CSS, and JavaScript. Two players take turns playing X and O. The game detects wins and draws and prevents additional moves after the game ends.

## How to run

1. Download or clone this repository.
2. Open `html-visualizer/index.html` in a web browser.
3. Click Start and take turns selecting empty squares.
4. Click Restart to begin a new game.

## BFS and DFS

The game converts the current board into an array containing lowercase x, o, and null values.

- **BFS (Breadth-First Search):** Uses a queue to explore possible board states level by level.
- **DFS (Depth-First Search):** Uses a stack to explore one path before moving to another.

Both algorithms use a Set to avoid counting duplicate states and stop expanding a board when the game is over. The Run BFS and Run DFS buttons display the number of unique states visited from the current board. Starting from an empty board, both algorithms are expected to visit 5,478 unique states, including the starting board.

## Three additional features

1. **Undo:** Removes the last move and restores the previous player's turn.
2. **Hint:** Highlights a winning move, a move that blocks the opponent, or an available square.
3. **Scoreboard:** Tracks X wins, O wins, and draws across rounds until the page is refreshed.

## Files

- `html-visualizer/index.html` - Game layout and buttons.
- `html-visualizer/index.js` - Game logic and additional features.
- `html-visualizer/style.css` - Game styling.
- `testingbfsdfs.js` - BFS and DFS algorithms.

Starter code: [Class repository](https://github.com/Stevenhulse14/Tic-Tac-Toe-bfs-dfs).
