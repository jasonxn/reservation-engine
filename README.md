# Reservation engine

A fix for two defects in a small reservation engine (5 units of capacity).

## The defects
| Step | Operation | Result |
|---|---|---|
| 1 | RESERVE(a,2) | accepted |
| 2 | RESIZE(a,1) | accepted, but free is 3 instead of 4 |
| 3 | MOVE(a,b) | accepted |
| 4 | MOVE(b,a) | accepted, but `a` was already used |

## Fixes (`src/engine.ts`)
- Resize: `free += old - n`, which handles growing and shrinking.
- Move: reject any target in `used`, not only active ones.

## Tests
`npm install && npm test`

`test/shortest.test.ts` searches the original rules exhaustively and shows that
no trace shorter than 4 operations exposes both defects.

Built with AI assistance.
