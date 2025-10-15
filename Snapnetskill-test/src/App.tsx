import React, { useState } from "react";
import { bfs } from "./algorithms/bfs";
import { dfs } from "./algorithms/dfs";
import type { Point } from "./types";
import type { CellState } from "./types";
import Grid from "./components/Grid";
import Controls from "./components/Controls";

const App: React.FC = () => {
  const [rows, setRows] = useState(8);
  const [cols, setCols] = useState(8);
  const [grid, setGrid] = useState<CellState[][]>(
    Array.from({ length: rows }, () => Array(cols).fill("empty"))
  );
  const [start, setStart] = useState<Point | null>(null);
  const [end, setEnd] = useState<Point | null>(null);
  const [algorithm, setAlgorithm] = useState<"BFS" | "DFS">("BFS");

  const generateGrid = () =>
    setGrid(Array.from({ length: rows }, () => Array(cols).fill("empty")));

  const handleCellClick = (r: number, c: number) => {
    const newGrid = grid.map((row) => [...row]);
    const current = newGrid[r][c];

    // Toggle wall
    if (current === "empty") newGrid[r][c] = "wall";
    else if (current === "wall") newGrid[r][c] = "empty";
    else return;

    setGrid(newGrid);
  };

  const handleSetStartOrEnd = (r: number, c: number) => {
    const newGrid = grid.map((row) => [...row]);
    if (!start) {
      newGrid[r][c] = "start";
      setStart({ row: r, col: c });
    } else if (!end) {
      newGrid[r][c] = "end";
      setEnd({ row: r, col: c });
    }
    setGrid(newGrid);
  };

  const runSearch = () => {
    if (!start || !end) return alert("Please select start and end points.");

    const numericGrid = grid.map((row) =>
      row.map((cell) => (cell === "wall" ? 1 : 0))
    );
    const path =
      algorithm === "BFS"
        ? bfs(numericGrid, start, end)
        : dfs(numericGrid, start, end);

    if (!path) return alert("No path found!");

    const newGrid = grid.map((row) => [...row]);
    path.forEach((p) => {
      if (newGrid[p.row][p.col] === "empty") newGrid[p.row][p.col] = "path";
    });
    setGrid(newGrid);
  };

  return (
    <div className="flex flex-col items-center gap-4 p-6">
      <h1 className="text-2xl font-bold text-center">
        Shortest Path Visualization
      </h1>
      <p className="text-sm text-gray-600 text-center">
        Click once to set <strong>Start</strong>, again for <strong>End</strong>
        . Click other cells to toggle <strong>Walls</strong>.
      </p>

      <Controls
        rows={rows}
        cols={cols}
        setRows={setRows}
        setCols={setCols}
        generateGrid={generateGrid}
        runSearch={runSearch}
        algorithm={algorithm}
        setAlgorithm={setAlgorithm}
      />

      <Grid
        grid={grid}
        onCellClick={(r, c) =>
          !start || !end ? handleSetStartOrEnd(r, c) : handleCellClick(r, c)
        }
      />
    </div>
  );
};

export default App;
