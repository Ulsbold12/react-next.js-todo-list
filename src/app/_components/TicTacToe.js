"use client";
import { useState } from "react";

export default function TicTacToe() {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [difficulty, setDifficulty] = useState("Impossible");
  const winner = calculateWinner(board);

  const handleClick = (index) => {
    if (board[index] || winner || !isXNext) return;

    const newBoard = [...board];
    newBoard[index] = "X";
    setBoard(newBoard);
    setIsXNext(false);

    setTimeout(() => {
      makeAIMove(newBoard);
    }, 500);
  };

  const makeAIMove = (currentBoard) => {
    if (calculateWinner(currentBoard)) return;

    let move;
    if (difficulty === "Easy") {
      move = randomMove(currentBoard);
    } else if (difficulty === "Normal") {
      // 50% random, 50% smart
      move =
        Math.random() < 0.5
          ? randomMove(currentBoard)
          : findBestMove(currentBoard);
    } else {
      // Impossible
      move = findBestMove(currentBoard);
    }

    if (move === undefined) return;

    const newBoard = [...currentBoard];
    newBoard[move] = "O";
    setBoard(newBoard);
    setIsXNext(true);
  };

  const handleReset = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gradient-to-br from-sky-100 to-indigo-200">
      <h1 className="text-4xl font-bold mb-6 text-gray-800">
        🎯 Tic Tac Toe AI
      </h1>

      {/* Difficulty Selector */} 
      <div className="mb-4 flex gap-2">
        {["Easy", "Normal", "Impossible"].map((level) => (
          <button
            key={level}
            onClick={() => setDifficulty(level)}
            className={`px-4 py-2 rounded-full text-white ${
              difficulty === level
                ? "bg-blue-600"
                : "bg-blue-400 hover:bg-blue-500"
            }`}>
            {level}
          </button>
        ))}
      </div>

      {/* Board */}
      <div className="grid grid-cols-3 gap-3">
        {board.map((cell, i) => (
          <button
            key={i}
            onClick={() => handleClick(i)}
            className="w-24 h-24 bg-white text-4xl font-bold rounded-xl shadow-md border border-gray-300 hover:bg-gray-100 transition">
            {cell}
          </button>
        ))}
      </div>

      {/* Status */}
      <div className="mt-6 text-2xl text-gray-700">
        {winner
          ? winner === "Draw"
            ? "😐 Тэнцлээ!"
            : `🏆 ${winner} яллаа!`
          : `🕹️ ${isXNext ? "X" : "O"}-ийн нүүдэл (${difficulty})`}
      </div>

      {/* Reset */}
      <button
        onClick={handleReset}
        className="mt-6 px-6 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full">
        Reset Game
      </button>
    </div>
  );
}

// ====================== Logic ======================

function calculateWinner(board) {
  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  for (let [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c])
      return board[a];
  }
  if (board.every((cell) => cell)) return "Draw";
  return null;
}

function ranㄹdomMove(board) {
  const empty = board.map((v, i) => (v ? null : i)).filter((v) => v !== null);
  return empty.length
    ? empty[Math.floor(Math.random() * empty.length)]
    : undefined;
}

// === AI (Minimax) ===
function findBestMove(board) {
  let bestScore = -Infinity;
  let move;
  for (let i = 0; i < 9; i++) {
    if (!board[i]) {
      board[i] = "O";
      let score = minimax(board, 0, false);
      board[i] = null;
      if (score > bestScore) {
        bestScore = score;
        move = i;
      }
    }
  }
  return move;
}

function minimax(board, depth, isMaximizing) {
  const winner = calculateWinner(board);
  if (winner === "O") return 10 - depth;
  if (winner === "X") return depth - 10;
  if (!board.includes(null)) return 0;

  if (isMaximizing) {
    let bestScore = -Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = "O";
        let score = minimax(board, depth + 1, false);
        board[i] = null;
        bestScore = Math.max(score, bestScore);
      }
    }
    return bestScore;
  } else {
    let bestScore = Infinity;
    for (let i = 0; i < 9; i++) {
      if (!board[i]) {
        board[i] = "X";
        let score = minimax(board, depth + 1, true);
        board[i] = null;
        bestScore = Math.min(score, bestScore);
      }
    }
    return bestScore;
  }
}
