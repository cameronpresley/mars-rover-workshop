import input from "@inquirer/input";
import type { Command, Rover } from "./model.js";
import {
  commandToAction,
  roverToString,
  stringToCommand,
} from "./converters.js";
import { compose } from "./helpers.js";

// async function main() {
//   const prompt = [
//     "Move (F)orward",
//     "Move (B)ackward",
//     "Turn (L)eft",
//     "Turn (R)ight",
//     "(Q)uit",
//   ].join(", ");

//   let r: Rover = { x: 0, y: 0, direction: "North" };
//   let c: Command = "Unknown";
//   while (c !== "Quit") {
//     console.log(roverToString(r));
//     const choice = await input({ message: prompt });
//     c = stringToCommand(choice);
//     const action = commandToAction(c);
//     r = action(r);
//   }
// }

function main() {
  const r: Rover = { x: 0, y: 0, direction: "North" };
  const commands = "ffffffflfffffrrbbbbblllllrq";

  // With multiple mappings
  // const final = commands
  //   .split("")
  //   .map((x) => stringToCommand(x))
  //   .map((x) => commandToAction(x))
  //   .reduce((state, action) => action(state), r);

  // With single map
  const stringToAction = compose(stringToCommand, commandToAction);
  const final = commands
    .split("")
    .map((x) => stringToAction(x))
    .reduce((state, action) => action(state), r);

  console.log(roverToString(final));
}

main();
