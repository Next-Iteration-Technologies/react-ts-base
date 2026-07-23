# Code Smells in `app.js` (tic-tac-toe)

A walkthrough of the clean-code smells in the deliberately bad tic-tac-toe implementation in `app.js` (this folder), why each one hurts, and how to fix it. Line numbers refer to `app.js`. Fix snippets use TypeScript types where they help — in plain JS, read them as the shape the values should have.

---

## 1. No tests

**Where:** there is no safety net proving what the component does today.

**Why it hurts:** Nobody can refactor any of the smells below safely — there is no way to prove behavior stayed the same.

**Fix:** Add characterization tests against the current behavior *before* touching the code — this is the first step of the refactoring (see the [Suggested refactoring order](#suggested-refactoring-order) below), then work smell by smell keeping the suite green.

---

## 2. Meaningless names

**Where:** lines 4–11 — `a`, `b`, `c`, `d`, `e`, `f`, `doTheThing`, `tmp`, `x`.

**Why it hurts:** The reader must reverse-engineer every variable's purpose from usage. `c` holds *four* different meanings (`''`, `'X'`, `'O'`, `'draw'`) and nothing about the name says so. `doTheThing` says nothing about what the thing is.

**Fix:** Intention-revealing names.

```tsx
const [board, setBoard] = useState(EMPTY_BOARD)
const [isXTurn, setIsXTurn] = useState(true)
const [outcome, setOutcome] = useState(null)
const [scores, setScores] = useState({ X: 0, O: 0, draws: 0 })

function handleCellClick(index) { ... }
```

---

## 3. Magic strings and stringly-typed state

**Where:** `'X'`, `'O'`, `'draw'`, and `''` used as sentinels throughout (lines 12, 20–22, 28, 109, 118).

**Why it hurts:** A typo (`'x'`, `'Draw'`) runs fine and silently breaks the game. The empty string doing double duty as "no mark" *and* "no winner" hides the state machine.

**Fix:** Model the domain with types so invalid values can't exist (in TypeScript the compiler enforces this):

```tsx
type Player = 'X' | 'O'
type Cell = Player | null
type Outcome = { kind: 'won'; winner: Player } | { kind: 'draw' } | null
```

---

## 4. Massive duplication — the eight win checks

**Where:** lines 26–97. Eight nearly identical `if` blocks, each hardcoding one line's indices and repeating the same winner/score logic.

**Why it hurts:** ~70 lines that should be ~10. Any rule change (e.g. board size, highlight the winning line) must be applied eight times, and one missed edit creates a bug that only shows up for one specific line.

**Fix:** Data over code — declare the lines once, loop over them in a pure function.

```tsx
const WIN_LINES = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
]

function findWinner(board) {
  for (const [i, j, k] of WIN_LINES) {
    if (board[i] && board[i] === board[j] && board[j] === board[k]) {
      return board[i]
    }
  }
  return null
}
```

---

## 5. Duplicated score-increment logic

**Where:** the `if (tmp[n] === 'X') setD(d + 1) else setE(e + 1)` block is copy-pasted inside all eight win checks (lines 28–32, 37–41, …).

**Why it hurts:** Same change-in-eight-places problem as above, and it couples win *detection* to score *bookkeeping*.

**Fix:** Compute the winner once, then update the score once. Keying scores by player name removes the branch entirely:

```tsx
const winner = findWinner(nextBoard)
if (winner) {
  setOutcome({ kind: 'won', winner })
  setScores((s) => ({ ...s, [winner]: s[winner] + 1 }))
}
```

---

## 6. One long function doing everything

**Where:** `doTheThing` (lines 11–112): validates the move, applies it, flips the turn, detects eight win conditions, detects the draw, and updates three scoreboards.

**Why it hurts:** Violates the Single Responsibility Principle — you can't reason about (or test) win detection without wading through click handling and score updates. It's also untestable without rendering the component.

**Fix:** Extract pure functions (`findWinner`, `isBoardFull`) that take a board and return an answer, leaving the handler as a short orchestrator. Pure functions get cheap unit tests with no DOM.

---

## 7. Nine-clause draw check

**Where:** lines 98–108 — `tmp[0] !== '' && tmp[1] !== '' && … && tmp[8] !== ''`.

**Why it hurts:** Verbose, easy to miss a cell, and hardcodes the board size.

**Fix:**

```tsx
const isBoardFull = (board) => board.every((cell) => cell !== null)
```

---

## 8. Copy-pasted JSX — nine hand-written cells

**Where:** lines 123–182. Nine `<div>` blocks differing only in the index, each repeating an identical seven-property inline style object.

**Why it hurts:** ~60 lines of pure duplication. Changing the cell size means nine edits; adding a tenth property means nine edits. The 3×3 structure is implicit in copy-paste rather than expressed in code.

**Fix:** Render from data and extract a component.

```tsx
function Square({ value, onClick }) {
  return (
    <button className="square" onClick={onClick}>
      {value}
    </button>
  )
}

// in App:
<div className="board">
  {board.map((cell, i) => (
    <Square key={i} value={cell} onClick={() => handleCellClick(i)} />
  ))}
</div>
```

---

## 9. Repeated inline styles everywhere

**Where:** every element (lines 115–205); the 80×80 cell style appears nine times, the button style twice.

**Why it hurts:** Styling can't be reused or themed, bloats the JSX, and inline style objects are re-created on every render.

**Fix:** Move styles to a stylesheet (or CSS module) with classes like `.board`, `.square`, `.status`, `.controls`. The grid also becomes simpler: `display: grid; grid-template-columns: repeat(3, 80px)` replaces the three flex-row wrappers.

---

## 10. Duplicated reset logic in the two buttons

**Where:** lines 185–189 vs 195–202 — "reset all" repeats everything "new round" does, plus zeroing scores, all inline in JSX.

**Why it hurts:** The shared part can drift (e.g. someone adds a new piece of round state and updates only one button). Logic buried in JSX is harder to find and test.

**Fix:**

```tsx
function startNewRound() {
  setBoard(EMPTY_BOARD)
  setIsXTurn(true)
  setOutcome(null)
}

function resetEverything() {
  startNewRound()
  setScores({ X: 0, O: 0, draws: 0 })
}
```

---

## 11. Redundant / stored-but-derivable state

**Where:** `c` (winner) and `b` (turn) are stored, but both are fully derivable from the board history; `b === true` (lines 19, 118) is also a verbose way to write `b`.

**Why it hurts:** Stored copies of derivable facts can fall out of sync — the win checks and the board must be updated in lockstep or the UI lies. React's own docs call this out: don't store what you can compute.

**Fix:** Derive during render where practical:

```tsx
const winner = findWinner(board)
const isDraw = !winner && isBoardFull(board)
const currentPlayer = isXTurn ? 'X' : 'O'
```

(Scores genuinely are state — they survive rounds — so they stay in `useState`.)

---

## 12. No separation between game logic and presentation

**Where:** the whole file — rules, state, and markup live in one 210-line component.

**Why it hurts:** The game rules can't be tested or reused without React, and the component can't be understood at a glance.

**Fix:** Split into layers:

```
src/
├── game.js          // pure logic: WIN_LINES, findWinner, isBoardFull
├── useTicTacToe.js  // custom hook: state + actions (play, newRound, resetAll)
├── components/
│   ├── Board.jsx
│   ├── Square.jsx
│   ├── Status.jsx
│   └── ScoreBoard.jsx
└── App.jsx          // thin composition
```

---

## 13. Clickable `<div>`s — accessibility failure

**Where:** lines 124–181 — cells are `<div onClick>` with `cursor: pointer`.

**Why it hurts:** Divs aren't focusable, aren't announced as interactive by screen readers, and don't respond to Enter/Space. Keyboard users cannot play the game at all.

**Fix:** Use real `<button>` elements for cells (as in the `Square` component above), with `aria-label`s like `"cell 1, empty"` and a `disabled` state once the game ends.

---

## 14. Non-atomic state updates from one event

**Where:** `doTheThing` calls up to four separate `setX` functions per click and reads `d`, `e`, `f` from the closure (e.g. `setD(d + 1)`).

**Why it hurts:** Six independent `useState` calls for one logical state machine invite impossible intermediate states, and closure reads (`d + 1`) break if updates ever batch across renders.

**Fix:** Use functional updates (`setScores(s => ...)`) at minimum. Better, consolidate related state in the custom hook (or `useReducer`) so one action produces one coherent transition.

---

## Suggested refactoring order

1. **Tests first** (#1) — write characterization tests against the current behavior before touching the code (e.g. with vitest + Testing Library):
   - unit tests for `findWinner` / `isBoardFull` once extracted (all 8 win lines, no-winner, empty board),
   - component tests: X moves first, turns alternate, occupied cell ignored, clicks ignored after game over, win/draw messages, score increments, "new round" keeps scores, "reset all" clears them.
2. **Extract pure logic** (#4, #5, #6, #7) into `game.js` — biggest duplication win, immediately unit-testable.
3. **Rename everything** (#2) and introduce explicit domain values (#3).
4. **De-duplicate JSX** (#8) and reset handlers (#10); move styles to CSS (#9).
5. **Restructure state** (#11, #14) and split components/hook (#12).
6. **Accessibility pass** (#13).

Each step is small, behavior-preserving, and verified by the tests from step 1.
