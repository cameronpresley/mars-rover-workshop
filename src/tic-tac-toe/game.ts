import { hasTicTacToe, isBoardFull, type Board } from "./board.js";
import type { Player, GameState } from "./models.js";

export type Game = {
  board: Board;
  players: [Player, Player];
  state: GameState;
};

export function determineState(g: Game): GameState {
  if (hasTicTacToe(g.board, "X")) {
    return "GameOver";
  } else if (hasTicTacToe(g.board, "O")) {
    return "GameOver";
  } else if (isBoardFull(g.board)) {
    return "GameOver";
  } else if (g.state === "X Turn") {
    return "O Turn";
  } else {
    return "X Turn";
  }
}

export function create(): Game {
  return {
    board: [
      ["*", "*", "*"],
      ["*", "*", "*"],
      ["*", "*", "*"],
    ],
    players: [
      { id: 1, tag: "X" },
      { id: 2, tag: "O" },
    ],
    state: "X Turn",
  };
}
