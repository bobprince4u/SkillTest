import type { Point } from "../types";

export function dfs(
  grid: number[][],
  start: Point,
  end: Point
): Point[] | null {
  const rows = grid.length;
  const cols = grid[0].length;
  const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
  const parent: (Point | null)[][] = Array.from({ length: rows }, () =>
    Array(cols).fill(null)
  );
  const directions = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];

  function explore(point: Point): boolean {
    const { row, col } = point;
    if (row === end.row && col === end.col) return true;

    visited[row][col] = true;
    for (const [dr, dc] of directions) {
      const nr = row + dr;
      const nc = col + dc;
      if (
        nr >= 0 &&
        nc >= 0 &&
        nr < rows &&
        nc < cols &&
        !visited[nr][nc] &&
        grid[nr][nc] === 0
      ) {
        parent[nr][nc] = point;
        if (explore({ row: nr, col: nc })) return true;
      }
    }
    return false;
  }

  explore(start);

  if (!visited[end.row][end.col]) return null;

  const path: Point[] = [];
  let curr: Point | null = end;
  while (curr) {
    path.push(curr);
    curr = parent[curr.row][curr.col];
  }
  return path.reverse();
}
