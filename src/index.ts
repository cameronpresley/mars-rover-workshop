import input from "@inquirer/input";
import type { Command, Rover } from "./model.js";
import {
  commandToAction,
  roverToString,
  stringToCommand,
} from "./converters.js";

async function main() {
  const prompt = [
    "Move (F)orward",
    "Move (B)ackward",
    "Turn (L)eft",
    "Turn (R)ight",
    "(Q)uit",
  ].join(", ");

  let r: Rover = { x: 0, y: 0, direction: "North" };
  let c: Command = "Unknown";
  while (c !== "Quit") {
    console.log(roverToString(r));
    const choice = await input({ message: prompt });
    c = stringToCommand(choice);
    const action = commandToAction(c);
    r = action(r);
  }
}

main();
