import type { Board } from "./board.js";
import { create, determineState, type Game } from "./game.js";
import input from "@inquirer/input";
import type { Space } from "./models.js";

async function main(): Promise<void> {
  let g: Game = create();

  console.clear();
  displayGame(g);
  while (g.state != "GameOver") {
    const choice = await getUserChoice(g.board);
    const space: Space = g.state === "O Turn" ? "O" : "X";
    g = {
      players: g.players,
      board: updateBoard(g.board, choice[0], choice[1], space),
      state: determineState(g),
    };
    console.clear();
    displayGame(g);
  }
}

main();

function displayGame(g: Game) {
  displayBoard(g.board);
  switch (g.state) {
    case "GameOver":
      console.log("Game Over!");
      break;
    case "X Turn":
      console.log("It's X's Turn!");
      break;
    case "O Turn":
      console.log("It's O's Turn!");
      break;
  }
}
function displayBoard(b: Board) {
  const content = b.map((x) => `${x[0]} ${x[1]} ${x[2]}`).join("\n");
  console.log(content);
}
async function getUserChoice(b: Board): Promise<[number, number]> {
  const isWithinRange = (s: string) => {
    const toNumber = +s;
    return Number.isInteger(toNumber) && toNumber >= 0 && toNumber <= 2;
  };
  const rowChoice = await input({ message: "Enter a row" });
  const colChoice = await input({ message: "Enter a column" });
  if (
    isWithinRange(rowChoice) &&
    isWithinRange(colChoice) &&
    b[+rowChoice]![+colChoice] === "*"
  ) {
    return [+rowChoice, +colChoice];
  } else {
    console.log("That entry isn't valid, try again");
    return getUserChoice(b);
  }
}
function updateBoard(b: Board, row: number, col: number, s: Space): Board {
  const newB: Board = [...b];
  newB[row]![col] = s;
  return newB;
}
