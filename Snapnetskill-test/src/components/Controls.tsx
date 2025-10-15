import React from "react";

type Props = {
  rows: number;
  cols: number;
  setRows: (v: number) => void;
  setCols: (v: number) => void;
  generateGrid: () => void;
  runSearch: () => void;
  algorithm: "BFS" | "DFS";
  setAlgorithm: (v: "BFS" | "DFS") => void;
};

const Controls: React.FC<Props> = ({
  rows,
  cols,
  setRows,
  setCols,
  generateGrid,
  runSearch,
  algorithm,
  setAlgorithm,
}) => (
  <div className="flex flex-wrap gap-2 justify-center items-center">
    <input
      type="number"
      className="border p-1 w-20"
      value={rows}
      onChange={(e) => setRows(Number(e.target.value))}
      placeholder="Rows"
    />
    <input
      type="number"
      className="border p-1 w-20"
      value={cols}
      onChange={(e) => setCols(Number(e.target.value))}
      placeholder="Cols"
    />
    <button
      onClick={generateGrid}
      className="bg-gray-200 px-3 py-1 rounded hover:bg-gray-300"
    >
      Generate Grid
    </button>
    <select
      value={algorithm}
      onChange={(e) => setAlgorithm(e.target.value as "BFS" | "DFS")}
      className="border p-1"
    >
      <option value="BFS">BFS</option>
      <option value="DFS">DFS</option>
    </select>
    <button
      onClick={runSearch}
      className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
    >
      Run {algorithm}
    </button>
  </div>
);

export default Controls;
