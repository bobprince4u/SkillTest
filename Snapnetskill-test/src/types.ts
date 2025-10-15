export type Point = {
  row: number;
  col: number;
};

export type CellState = "empty" | "start" | "end" | "path" | "visited" | "wall";
