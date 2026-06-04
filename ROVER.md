# Requirements

- [Initial State](#initial-state)
- [Commands](#commands)
- [User Workflow](#user-workflow)

## Initial State

- Rover starts at (0, 0) facing North
- A Rover can face North, South, East, or West

## Commands

- Rover can receive the following commands
  - Move Forward
  - Move Backward
  - Turn Left
  - Turn Right
  - Quit

### Move Forward

Rover moves one "unit" in the direction that it's facing. **The rover's direction does not change**

- When facing North, then Rover's Y increases by 1
- When facing South, then Rover's Y decreases by 1
- When facing East, then Rover's X increases by 1
- When facing West, then Rover's X decreases by 1

### Move Backward

Rover moves one "unit" away from the direction it's facing.

_Note: This is the opposite of the [Move Forward](#move-forward) command_

- When facing North, then Rover's Y decreases by 1
- When facing South, then Rover's Y increases by 1
- When facing East, then Rover's X decreases by 1
- When facing West, then Rover's X increases by 1

### Turn Left

Rover rotates 90 degrees to the left, facing a different direction. **The Rover's X and Y are not changed.**

- When facing North, then Rover should face West
- When facing West, then Rover should face South
- When facing South, then Rover should face East
- When facing East, then Rover should face North

### Turn Right

Rover rotates 90 degrees to the right, facing a different direction. **The Rover's X and Y are not changed**

_Note: This is the opposite of the [Turn Left](#turn-left) command_

- When facing North, then Rover should face East
- When facing East, then Rover should face South
- When facing South, then Rover should face West
- When facing West, then Rover should face North

### Quit

The rover doesn't move and the application should quit

## User Workflow

- Rover's current state should be displayed as

```shell
Rover is at (X, Y) facing (North/South/East/West)
```

User can enter the following

- f or F denotes Move Forward
- b or B denotes Move Backward
- l or L denotes Turn Left
- r or R denotes Turn Right
- q or Q denotes Quit

Any other inputs are considered invalid and should prompt the user again
