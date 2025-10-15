import React from "react";
import type { CellState } from "../types";

type Props = {
  state: CellState;
  onClick: () => void;
};

const colorMap: Record<CellState, string> = {
  empty: "bg-gray-200",
  start: "bg-green-500",
  end: "bg-red-500",
  path: "bg-yellow-400",
  visited: "bg-blue-300",
  wall: "bg-gray-800",
};

const Cell: React.FC<Props> = ({ state, onClick }) => (
  <div
    onClick={onClick}
    className={`w-[28px] h-[28px] border border-gray-400 cursor-pointer ${colorMap[state]} rounded-sm`}
  />
);

export default Cell;
