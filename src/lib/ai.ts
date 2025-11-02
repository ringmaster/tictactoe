import type { Board, Player, Cell } from './game.svelte';

const WINNING_COMBINATIONS = [
	[0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
	[0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
	[0, 4, 8], [2, 4, 6]              // Diagonals
];

function checkWinner(board: Board): Player | null {
	for (const [a, b, c] of WINNING_COMBINATIONS) {
		if (board[a] && board[a] === board[b] && board[a] === board[c]) {
			return board[a] as Player;
		}
	}
	return null;
}

function checkDraw(board: Board): boolean {
	return board.every(cell => cell !== null);
}

function getAvailableMoves(board: Board): number[] {
	return board
		.map((cell, index) => cell === null ? index : -1)
		.filter(index => index !== -1);
}

interface MinimaxResult {
	score: number;
	move?: number;
}

function minimax(
	board: Board,
	depth: number,
	isMaximizing: boolean,
	aiPlayer: Player,
	humanPlayer: Player
): MinimaxResult {
	const winner = checkWinner(board);

	// Terminal states
	if (winner === aiPlayer) {
		return { score: 10 - depth };
	}
	if (winner === humanPlayer) {
		return { score: depth - 10 };
	}
	if (checkDraw(board)) {
		return { score: 0 };
	}

	const availableMoves = getAvailableMoves(board);

	if (isMaximizing) {
		let bestScore = -Infinity;
		let bestMove: number | undefined;

		for (const move of availableMoves) {
			const newBoard = [...board];
			newBoard[move] = aiPlayer;

			const result = minimax(newBoard, depth + 1, false, aiPlayer, humanPlayer);

			if (result.score > bestScore) {
				bestScore = result.score;
				bestMove = move;
			}
		}

		return { score: bestScore, move: bestMove };
	} else {
		let bestScore = Infinity;
		let bestMove: number | undefined;

		for (const move of availableMoves) {
			const newBoard = [...board];
			newBoard[move] = humanPlayer;

			const result = minimax(newBoard, depth + 1, true, aiPlayer, humanPlayer);

			if (result.score < bestScore) {
				bestScore = result.score;
				bestMove = move;
			}
		}

		return { score: bestScore, move: bestMove };
	}
}

export function getBestMove(board: Board, aiPlayer: Player): number {
	const humanPlayer: Player = aiPlayer === 'X' ? 'O' : 'X';
	const result = minimax(board, 0, true, aiPlayer, humanPlayer);

	// Fallback to first available move if minimax fails
	if (result.move === undefined) {
		const availableMoves = getAvailableMoves(board);
		return availableMoves[0];
	}

	return result.move;
}
