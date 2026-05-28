//import input from "@inquirer/input";
import type { Rover } from "./model.js";

async function main() {
  // const name = await input({ message: "What's your name?" });
  // console.log(`Hello ${name}!`);
  const r: Rover = { x: 0, y: 0, direction: "North" };

  console.log(r);
}

main();
