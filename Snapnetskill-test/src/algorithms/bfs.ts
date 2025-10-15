import type { Point } from "../types";

export function bfs(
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
  const queue: Point[] = [start];
  visited[start.row][start.col] = true;

  while (queue.length > 0) {
    const current = queue.shift()!;
    if (current.row === end.row && current.col === end.col) break;

    for (const [dr, dc] of directions) {
      const nr = current.row + dr;
      const nc = current.col + dc;
      if (
        nr >= 0 &&
        nc >= 0 &&
        nr < rows &&
        nc < cols &&
        !visited[nr][nc] &&
        grid[nr][nc] === 0
      ) {
        visited[nr][nc] = true;
        parent[nr][nc] = current;
        queue.push({ row: nr, col: nc });
      }
    }
  }

  if (!visited[end.row][end.col]) return null;

  const path: Point[] = [];
  let curr: Point | null = end;
  while (curr) {
    path.push(curr);
    curr = parent[curr.row][curr.col];
  }
  return path.reverse();
}
