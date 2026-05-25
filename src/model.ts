export type Direction = "North" | "South" | "East" | "West";

export type Command =
  | "MoveForward"
  | "MoveBackward"
  | "TurnLeft"
  | "TurnRight"
  | "Quit"
  | "Unknown";

export type Rover = {
  readonly x: number;
  readonly y: number;
  readonly direction: Direction;
};
