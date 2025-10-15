import React from "react";
import type { CellState } from "../types";
import Cell from "./Cell";

type Props = {
  grid: CellState[][];
  onCellClick: (row: number, col: number) => void;
};

const Grid: React.FC<Props> = ({ grid, onCellClick }) => (
  <div
    className="grid gap-1 mt-4"
    style={{ gridTemplateColumns: `repeat(${grid[0].length}, 28px)` }}
  >
    {grid.map((row, r) =>
      row.map((cell, c) => (
        <Cell
          key={`${r}-${c}`}
          state={cell}
          onClick={() => onCellClick(r, c)}
        />
      ))
    )}
  </div>
);

export default Grid;
