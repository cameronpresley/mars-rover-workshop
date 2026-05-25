import { Dirent } from "node:fs";
import { moveBackward, moveForward } from "./commands.js";
import type { Rover } from "./model.js";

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
});
