import { hasTicTacToe, type Board } from "./board.js";

describe("board", () => {
  describe("hasTicTacToe", () => {
    describe("byRow", () => {
      it("When first row is all X", () => {
        const board: Board = [
          ["X", "X", "X"],
          ["*", "*", "*"],
          ["*", "*", "*"],
        ];

        expect(hasTicTacToe(board, "X")).toBeTruthy();
      });
      it("When second row is all X", () => {
        const board: Board = [
          ["*", "*", "*"],
          ["X", "X", "X"],
          ["*", "*", "*"],
        ];

        expect(hasTicTacToe(board, "X")).toBeTruthy();
      });
      it("When third row is all X", () => {
        const board: Board = [
          ["*", "*", "*"],
          ["*", "*", "*"],
          ["X", "X", "X"],
        ];

        expect(hasTicTacToe(board, "X")).toBeTruthy();
      });
      it("when first row isn't complete, then false", () => {
        const board: Board = [
          ["X", "X", "*"],
          ["*", "*", "*"],
          ["*", "*", "*"],
        ];

        expect(hasTicTacToe(board, "X")).toBeFalsy();
      });
      it("when first row isn't complete, then false", () => {
        const board: Board = [
          ["*", "X", "X"],
          ["*", "*", "*"],
          ["*", "*", "*"],
        ];

        expect(hasTicTacToe(board, "X")).toBeFalsy();
      });
    });
    describe("byColumn", () => {
      it("When first column is all X", () => {
        const board: Board = [
          ["X", "*", "*"],
          ["X", "*", "*"],
          ["X", "*", "*"],
        ];

        expect(hasTicTacToe(board, "X")).toBeTruthy();
      });
      it("When second column is all X", () => {
        const board: Board = [
          ["*", "X", "*"],
          ["*", "X", "*"],
          ["*", "X", "*"],
        ];

        expect(hasTicTacToe(board, "X")).toBeTruthy();
      });
      it("When third column is all X", () => {
        const board: Board = [
          ["*", "*", "X"],
          ["*", "*", "X"],
          ["*", "*", "X"],
        ];

        expect(hasTicTacToe(board, "X")).toBeTruthy();
      });
    });
    describe("byDiagonal", () => {
      it("When upper left diagonal is all X", () => {
        const board: Board = [
          ["X", "*", "*"],
          ["*", "X", "*"],
          ["*", "*", "X"],
        ];

        expect(hasTicTacToe(board, "X")).toBeTruthy();
      });
      it("When upper right diagonal is all X", () => {
        const board: Board = [
          ["X", "*", "*"],
          ["*", "X", "*"],
          ["*", "*", "X"],
        ];

        expect(hasTicTacToe(board, "X")).toBeTruthy();
      });
    });
  });
});
