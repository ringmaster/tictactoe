export type Player = 'X' | 'O';
export type Cell = Player | null;
export type Board = Cell[];

export interface GameState {
	board: Board;
	currentPlayer: Player;
	winner: Player | null;
	isDraw: boolean;
	isGameOver: boolean;
}

const WINNING_COMBINATIONS = [
	[0, 1, 2], // Top row
	[3, 4, 5], // Middle row
	[6, 7, 8], // Bottom row
	[0, 3, 6], // Left column
	[1, 4, 7], // Middle column
	[2, 5, 8], // Right column
	[0, 4, 8], // Diagonal top-left to bottom-right
	[2, 4, 6]  // Diagonal top-right to bottom-left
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

export function createGame() {
	let board = $state<Board>(Array(9).fill(null));
	let currentPlayer = $state<Player>('X');
	let winner = $state<Player | null>(null);
	let isDraw = $state(false);
	let isGameOver = $state(false);

	function makeMove(index: number): boolean {
		if (board[index] || isGameOver) {
			return false;
		}

		board[index] = currentPlayer;

		const gameWinner = checkWinner(board);
		if (gameWinner) {
			winner = gameWinner;
			isGameOver = true;
			return true;
		}

		if (checkDraw(board)) {
			isDraw = true;
			isGameOver = true;
			return true;
		}

		currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
		return true;
	}

	function reset() {
		board = Array(9).fill(null);
		currentPlayer = 'X';
		winner = null;
		isDraw = false;
		isGameOver = false;
	}

	function getAvailableMoves(): number[] {
		return board
			.map((cell, index) => cell === null ? index : -1)
			.filter(index => index !== -1);
	}

	return {
		get board() { return board; },
		get currentPlayer() { return currentPlayer; },
		get winner() { return winner; },
		get isDraw() { return isDraw; },
		get isGameOver() { return isGameOver; },
		makeMove,
		reset,
		getAvailableMoves,
		// For AI access
		_checkWinner: checkWinner,
		_checkDraw: checkDraw
	};
}

export type Game = ReturnType<typeof createGame>;
