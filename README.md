# Sudoku Generator

A Sudoku generator with multiple difficulty levels.

## Setup

```bash
python -m venv .venv
python -m pip install -r requirements.txt
```

Activate the virtual environment before running the project.

## Development with Docker

Run the API and web client together:

```bash
docker compose up --build
```

The web client is available at `http://localhost:5173` and the API at
`http://localhost:5000`.

## CLI

```bash
python -m generator
```

## Python

```python
from generator import generate_sudoku

puzzle, solution, stats = generate_sudoku(level='medium')
```

Available levels: `easy`, `medium`, `hard`, and `expert`.

## API

```bash
flask --app api run --debug
```

Generate a Sudoku puzzle:

```http
GET /api/sudoku?level=medium
```

Health check:

```http
GET /api/health
```

## Web

```bash
cd web
npm install
npm run dev
```

The client is available at `http://localhost:5173`. It runs the Python generator
directly in the browser with Pyodide in a Web Worker. The Flask API can be run
separately and is optional for the web client.
