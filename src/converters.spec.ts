import { commandToAction, stringToCommand } from "./converters.js";
import type { Command } from "./model.js";

describe("converters", () => {
  describe("stringToCommand", () => {
    it.each([
      ["f", "MoveForward"],
      ["F", "MoveForward"],
      ["  f  ", "MoveForward"],
      ["    F", "MoveForward"],
      ["b", "MoveBackward"],
      ["B", "MoveBackward"],
      ["  b  ", "MoveBackward"],
      ["    B", "MoveBackward"],
      ["l", "TurnLeft"],
      ["L", "TurnLeft"],
      ["  l  ", "TurnLeft"],
      ["    L", "TurnLeft"],
      ["r", "TurnRight"],
      ["R", "TurnRight"],
      ["  r  ", "TurnRight"],
      ["    R", "TurnRight"],
      ["q", "Quit"],
      ["Q", "Quit"],
      ["  q  ", "Quit"],
      ["    Q", "Quit"],
      ["", "Unknown"],
      ["apples", "Unknown"],
      [null!, "Unknown"],
    ] as [string, Command][])(
      "and string is %s, then output is %s",
      (input: string, expected: Command) => {
        const result = stringToCommand(input);

        expect(result).toBe(expected);
      },
    );
  });
  describe("commandToAction", () => {
    it.each([
      ["MoveForward", "moveForward"],
      ["MoveBackward", "moveBackward"],
      ["TurnLeft", "turnLeft"],
      ["TurnRight", "turnRight"],
      ["Quit", "doNothing"],
      ["Unknown", "doNothing"],
    ] as [Command, string][])(
      "and command is %s, then %s is returned",
      (c: Command, expectedName: string) => {
        const result = commandToAction(c);
        
        expect(result.name).toBe(expectedName);
      },
    );
  });
});
