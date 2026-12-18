import type { Difficulty, Sudoku } from './types';

type WorkerResult = { sudoku: Sudoku } | { error: string };

export function generateSudoku(worker: Worker, level: Difficulty): Promise<Sudoku> {
	return new Promise((resolve, reject) => {
		const listeners = new AbortController();
		const { signal } = listeners;

		worker.addEventListener(
			'message',
			({ data }: MessageEvent<WorkerResult>) => {
				listeners.abort();
				if ('error' in data) reject(new Error(data.error));
				else resolve(data.sudoku);
			},
			{ signal }
		);
		worker.addEventListener(
			'error',
			() => {
				listeners.abort();
				reject(new Error('The puzzle generator could not start.'));
			},
			{ signal }
		);
		worker.postMessage(level);
	});
}
