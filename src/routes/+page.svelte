<script lang="ts">
	import { createGame } from '$lib/game.svelte';
	import { getBestMove } from '$lib/ai';
	import { onMount } from 'svelte';

	const game = createGame();
	const AI_PLAYER = 'O';
	const HUMAN_PLAYER = 'X';

	let isAiThinking = $state(false);

	function handleCellClick(index: number) {
		if (game.isGameOver || game.board[index] || isAiThinking) {
			return;
		}

		// Human move
		const moveMade = game.makeMove(index);

		if (moveMade && !game.isGameOver && game.currentPlayer === AI_PLAYER) {
			// AI move with a slight delay for better UX
			isAiThinking = true;
			setTimeout(() => {
				const aiMove = getBestMove(game.board, AI_PLAYER);
				game.makeMove(aiMove);
				isAiThinking = false;
			}, 300);
		}
	}

	function handleReset() {
		game.reset();
		isAiThinking = false;
	}

	function getCellClass(index: number): string {
		const baseClass = 'cell';
		if (game.board[index]) {
			return `${baseClass} ${baseClass}--filled ${baseClass}--${game.board[index]?.toLowerCase()}`;
		}
		return baseClass;
	}

	function getStatusMessage(): string {
		if (game.winner) {
			return game.winner === HUMAN_PLAYER
				? '🎉 You win!'
				: '🤖 AI wins!';
		}
		if (game.isDraw) {
			return '🤝 It\'s a draw!';
		}
		if (isAiThinking) {
			return '🤔 AI is thinking...';
		}
		return game.currentPlayer === HUMAN_PLAYER
			? 'Your turn (X)'
			: 'AI\'s turn (O)';
	}
</script>

<div class="container">
	<h1>Tic Tac Toe</h1>

	<div class="status">{getStatusMessage()}</div>

	<div class="board">
		{#each game.board as cell, index}
			<button
				class={getCellClass(index)}
				onclick={() => handleCellClick(index)}
				disabled={game.isGameOver || cell !== null || isAiThinking}
			>
				{cell || ''}
			</button>
		{/each}
	</div>

	<button class="reset-btn" onclick={handleReset}>
		New Game
	</button>

	<div class="info">
		<p>You are <strong>X</strong>, AI is <strong>O</strong></p>
		<p>Click any empty cell to make your move</p>
	</div>
</div>

<style>
	:global(body) {
		margin: 0;
		padding: 0;
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
		background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
		min-height: 100vh;
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.container {
		text-align: center;
		padding: 2rem;
		background: white;
		border-radius: 20px;
		box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
		max-width: 500px;
		width: 100%;
	}

	h1 {
		color: #667eea;
		margin-top: 0;
		margin-bottom: 1rem;
		font-size: 2.5rem;
		font-weight: 700;
	}

	.status {
		font-size: 1.3rem;
		font-weight: 600;
		margin-bottom: 1.5rem;
		color: #333;
		min-height: 2rem;
	}

	.board {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 10px;
		margin: 0 auto 2rem;
		max-width: 400px;
		aspect-ratio: 1;
	}

	.cell {
		aspect-ratio: 1;
		background: #f0f0f0;
		border: none;
		border-radius: 10px;
		font-size: 3rem;
		font-weight: bold;
		cursor: pointer;
		transition: all 0.2s ease;
		color: #333;
	}

	.cell:not(.cell--filled):hover:not(:disabled) {
		background: #e0e0e0;
		transform: scale(1.05);
	}

	.cell:disabled {
		cursor: not-allowed;
	}

	.cell--filled {
		cursor: default;
	}

	.cell--x {
		color: #667eea;
		background: #e8eaff;
	}

	.cell--o {
		color: #764ba2;
		background: #f3e8ff;
	}

	.reset-btn {
		background: #667eea;
		color: white;
		border: none;
		padding: 12px 32px;
		font-size: 1.1rem;
		font-weight: 600;
		border-radius: 25px;
		cursor: pointer;
		transition: all 0.2s ease;
		box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
	}

	.reset-btn:hover {
		background: #5568d3;
		transform: translateY(-2px);
		box-shadow: 0 6px 20px rgba(102, 126, 234, 0.5);
	}

	.reset-btn:active {
		transform: translateY(0);
	}

	.info {
		margin-top: 2rem;
		color: #666;
		font-size: 0.9rem;
	}

	.info p {
		margin: 0.5rem 0;
	}

	.info strong {
		color: #667eea;
	}
</style>
