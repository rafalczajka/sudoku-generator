import packageSource from '@python-generator/__init__.py?raw';
import generatorSource from '@python-generator/sudoku_generator.py?raw';

import type { Difficulty, Sudoku } from './types';

const indexURL = 'https://cdn.jsdelivr.net/pyodide/v314.0.8/full/';
const packagePath = '/home/pyodide/generator';

type PyodideRuntime = {
	FS: {
		mkdir(path: string): void;
		writeFile(path: string, source: string): void;
	};
	runPython(source: string): unknown;
};

type PythonGenerator = (level: Difficulty) => string;

async function loadGenerator(): Promise<PythonGenerator> {
	const loader = new URL('pyodide.mjs', indexURL).href;

	const { loadPyodide } = (await import(/* @vite-ignore */ loader)) as {
		loadPyodide(options: { indexURL: string }): Promise<PyodideRuntime>;
	};

	const python = await loadPyodide({ indexURL });

	python.FS.mkdir(packagePath);
	python.FS.writeFile(`${packagePath}/__init__.py`, packageSource);
	python.FS.writeFile(`${packagePath}/sudoku_generator.py`, generatorSource);

	return python.runPython(`
import json
from generator import generate_sudoku

def generate_sudoku_json(level):
    puzzle, solution, stats = generate_sudoku(level=level)
    return json.dumps(dict(puzzle=puzzle, solution=solution, stats=stats))

generate_sudoku_json
`) as PythonGenerator;
}

let generator: Promise<PythonGenerator> | undefined;

self.onmessage = async ({ data: level }: MessageEvent<Difficulty>) => {
	try {
		const generate = await (generator ??= loadGenerator());
		const sudoku: Sudoku = JSON.parse(generate(level));
		self.postMessage({ sudoku });
	} catch (error) {
		console.error('Local Sudoku generation failed.', error);
		self.postMessage({ error: 'The browser could not generate a puzzle.' });
	}
};
