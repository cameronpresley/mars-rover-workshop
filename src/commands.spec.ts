import { moveBackward, moveForward, turnLeft, turnRight } from "./commands.js";
import type { Rover, Direction } from "./model.js";

describe("commands", () => {
  describe("moveForward", () => {
    it("and facing north, then y increases by 1", () => {
      const rover: Rover = { x: 0, y: 0, direction: "North" };

      const actual = moveForward(rover);

      const expectedRover: Rover = { x: 0, y: 1, direction: "North" };
      expect(actual).toMatchObject(expectedRover);
    });
    it("and facing south, then y decreases by 1", () => {
      const rover: Rover = { x: 0, y: 0, direction: "South" };

      const actual = moveForward(rover);

      const expectedRover: Rover = { x: 0, y: -1, direction: "South" };
      expect(actual).toMatchObject(expectedRover);
    });
    it("and facing east, then x increases by 1", () => {
      const rover: Rover = { x: 0, y: 0, direction: "East" };

      const actual = moveForward(rover);

      const expectedRover: Rover = { x: 1, y: 0, direction: "East" };
      expect(actual).toMatchObject(expectedRover);
    });
    it("and facing west, then x decreases by 1", () => {
      const rover: Rover = { x: 0, y: 0, direction: "West" };

      const actual = moveForward(rover);

      const expectedRover: Rover = { x: -1, y: 0, direction: "West" };
      expect(actual).toMatchObject(expectedRover);
    });
  });
  describe("moveBackward", () => {
    it("and facing north, then y decreases by 1", () => {
      const rover: Rover = { x: 0, y: 0, direction: "North" };

      const actual = moveBackward(rover);

      const expectedRover: Rover = { x: 0, y: -1, direction: "North" };
      expect(actual).toMatchObject(expectedRover);
    });
    it("and facing south, then y increases by 1", () => {
      const rover: Rover = { x: 0, y: 0, direction: "South" };

      const actual = moveBackward(rover);

      const expectedRover: Rover = { x: 0, y: 1, direction: "South" };
      expect(actual).toMatchObject(expectedRover);
    });
    it("and facing east, then x decreases by 1", () => {
      const rover: Rover = { x: 0, y: 0, direction: "East" };

      const actual = moveBackward(rover);

      const expectedRover: Rover = { x: -1, y: 0, direction: "East" };
      expect(actual).toMatchObject(expectedRover);
    });
    it("and facing west, then x increases by 1", () => {
      const rover: Rover = { x: 0, y: 0, direction: "West" };

      const actual = moveBackward(rover);

      const expectedRover: Rover = { x: 1, y: 0, direction: "West" };
      expect(actual).toMatchObject(expectedRover);
    });
  });
  describe("turnLeft", () => {
    it.each([
      ["North", "West"],
      ["West", "South"],
      ["South", "East"],
      ["East", "North"],
    ] as [Direction, Direction][])(
      "and facing %s, then rover faces %s",
      (start: Direction, expected: Direction) => {
        const rover: Rover = { x: 0, y: 0, direction: start };

        const actual = turnLeft(rover);

        const expectedRover: Rover = { x: 0, y: 0, direction: expected };
        expect(actual).toMatchObject(expectedRover);
      },
    );
  });
  describe("turnRight", () => {
    it.each([
      ["North", "East"],
      ["East", "South"],
      ["South", "West"],
      ["West", "North"],
    ] as [Direction, Direction][])(
      "and facing %s, then rover faces %s",
      (start: Direction, expected: Direction) => {
        const rover: Rover = { x: 0, y: 0, direction: start };

        const actual = turnRight(rover);

        const expectedRover: Rover = { x: 0, y: 0, direction: expected };
        expect(actual).toMatchObject(expectedRover);
      },
    );
  });
});
