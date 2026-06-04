import type { Space } from "./models.js";

export type Board = [
  [Space, Space, Space],
  [Space, Space, Space],
  [Space, Space, Space],
];

export function hasTicTacToe(board: Board, s: Space): boolean {
  const hasByRow = board.some((row) => row.every((x) => x === s));
  const hasByUpperDiagonal = range(0, 3)
    .map((x) => board[x]![x])
    .every((x) => x === s);

  const hasLowerDiagonal = [board[2][0], board[1][1], board[0][2]].every(
    (x) => x === s,
  );
  const hasByColumn = [
    [board[0][0], board[1][0], board[2][0]],
    [board[0][1], board[1][1], board[2][1]],
    [board[0][2], board[1][2], board[2][2]],
  ].some((col) => col.every((x) => x === s));
  return hasByRow || hasByColumn || hasLowerDiagonal || hasByUpperDiagonal;
}

export function isBoardFull(board: Board): boolean {
  const gameIsWon = hasTicTacToe(board, "X") || hasTicTacToe(board, "O");
  const allSpacesOccupied = board.flatMap((x) => x).every((y) => y !== "*");
  return !gameIsWon && allSpacesOccupied;
}

export function range(start: number, length: number): number[] {
  return Array.from(new Array(length).keys()).map((x) => x + start);
}
