export type Space = "X" | "O" | "*";

export type Player = { tag: "X"; id: 1 } | { tag: "O"; id: 2 };
export type GameState = "GameOver" | "X Turn" | "O Turn";
