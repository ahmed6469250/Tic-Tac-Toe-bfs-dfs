# Homework 5 - Tic Tac Toe

Features I chose:
- Undo with a stack
- Hint using BFS
- Scoreboard with Reset Scores

## Part 1B

BFS visits boards level by level using a queue. DFS follows one path as far as possible using a stack before going back.

The visited Set prevents the same board from being counted more than once. It stores each board as a JSON string.

Open html-visualizer/index.html in a browser to play. Run node testingbfsdfs.js to check the search counts.
