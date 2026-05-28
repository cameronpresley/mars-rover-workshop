import {
  doNothing,
  moveBackward,
  moveForward,
  turnLeft,
  turnRight,
} from "./commands.js";
import type { Command, Rover } from "./model.js";

export function stringToCommand(s: string): Command {
  switch (s?.toLowerCase().trim()) {
    case "f":
      return "MoveForward";
    case "b":
      return "MoveBackward";
    case "l":
      return "TurnLeft";
    case "r":
      return "TurnRight";
    case "q":
      return "Quit";
    default:
      return "Unknown";
  }
}

export type Action = (r: Rover) => Rover;
export function commandToAction(c: Command): Action {
  switch (c) {
    case "MoveForward":
      return moveForward;
    case "MoveBackward":
      return moveBackward;
    case "TurnLeft":
      return turnLeft;
    case "TurnRight":
      return turnRight;
    case "Quit":
      return doNothing;
    case "Unknown":
      return doNothing;
  }
}

export function roverToString(r: Rover): string {
  return `Rover is at (${r.x}, ${r.y}) facing ${r.direction}`;
}
