# Design Document: Quiz Meme Expansion

## Overview

The Langsangan Gallery personality quiz currently has 5 questions with 4 options each, where each option references 2 meme IDs (primary worth 2 points, secondary worth 1 point). This creates 40 meme slots across the quiz, but only 19 unique memes are referenced (18 valid + 1 orphaned ID that doesn't exist in the meme collection). The remaining 118 memes can never receive points and can never appear as quiz results.

This expansion redesigns the quiz data and scoring system so that all 137 memes are eligible as quiz results, distributed proportionally across all 4 gallery wings. It also fixes 2 wing slug typos that break wing lookups for 2 memes, handles edge cases like missing personality text and orphaned references gracefully, and increases the runner-up display from 3 to 5.

### Current State Summary

| Metric | Current | Target |
|--------|---------|--------|
| Questions | 5 | 8 |
| Options per question | 4 | 4 |
| Memes per option | 2 | 4 |
| Total meme slots | 40 | 128 |
| Unique memes covered | 19 | 137 |
| Wing typos | 2 | 0 |
| Runner-ups displayed | 3 | 5 |
| Scoring (primary/secondary) | 2/1 points | Graduated 4/3/2/1 points |

### Key Decisions

**Question count: 8** (within the 5–10 range from Req 5.1). This balances coverage with quiz length — 8 questions × 4 options × 4 memes per option = 128 meme slots. With strategic overlap (some memes appear in multiple options for scoring differentiation), 128 slots comfortably cover all 137 memes.

**Memes per option: 4** with graduated scoring (4, 3, 2, 1 points by position). This replaces the current 2-meme, 2/1-point system. Graduated scoring provides finer-grained ranking differentiation and makes more memes eligible.

**Runner-ups: 5** (within the 3–5 range from Req 6.3). Shows more of the gallery, increasing discovery.

## Architecture

### Current Architecture

```mermaid
graph TD
    A[quiz.js<br/>questions array] --> B[Quiz.jsx]
    C[memes.js<br/>memes + wings arrays] --> B
    B --> D{score function}
    D --> E[Sort all memes by score]
    E --> F[winner = ranked[0]]
    E --> G[runner-ups = ranked[1:4]]
```

### Proposed Architecture

```mermaid
graph TD
    A[quiz.js<br/>questions array<br/>8 questions × 4 options × 4 memes] --> B[Quiz.jsx]
    C[memes.js<br/>memes + wings arrays<br/>typos fixed] --> B
    B --> D{score function<br/>graduated scoring}
    D --> E[Accumulate points per meme<br/>skip invalid IDs]
    E --> F[Sort all memes by score]
    F --> G[Filter: hasValidPersonality]
    G --> H[winner = first valid meme]
    G --> I[runner-ups = next 5 valid memes]
    C --> J[getWing helper]
    J --> K[Wing metadata for display]
```

The architecture changes are minimal — the same two data files and the same component. The key changes are:

1. **quiz.js**: Expanded questions array with 4 memes per option instead of 2
2. **memes.js**: Fix 2 wing slug typos
3. **Quiz.jsx**: Updated `score()` function with graduated scoring, personality validation, orphaned reference handling, and 5 runner-ups

No new files, no new dependencies, no new components.

## Components and Interfaces

### 1. `src/data/quiz.js`

**Current interface** (unchanged structure):
```js
export const questions = [
  {
    q: "question text",
    options: [
      { text: "option text", memes: ["meme-id-1", "meme-id-2", "meme-id-3", "meme-id-4"] },
      // ...
    ]
  },
  // ... 8 questions total
]
```

**Changes**: Each option's `memes` array grows from 2 entries to 4. New questions added to reach 8 total. Every meme ID in the gallery must appear in at least one option.

### 2. `src/data/memes.js`

**Current interface** (unchanged structure):
```js
export const wings = [/* 4 wing objects */]
export const memes = [/* 137 meme objects */]
export function getMeme(id) { /* ... */ }
export function getWing(slug) { /* ... */ }
```

**Changes**: Fix 2 wing slug typos in meme objects:
- `goodness-gracious`: `wing: 'avat-garde'` → `wing: 'avant-garde'`
- `saan-niyo-siya-dalahen`: `wing: 'social-reaslim'` → `wing: 'social-realism'`

### 3. `src/pages/Quiz.jsx`

**Current `score()` function**:
```js
function score(picks) {
  const totals = {}
  picks.forEach((opt) =>
    opt.memes.forEach((id, n) => (totals[id] = (totals[id] || 0) + (n === 0 ? 2 : 1)))
  )
  const ranked = [...memes].sort((a, b) => (totals[b.id] || 0) - (totals[a.id] || 0))
  return { winner: ranked[0], totals }
}
```

**Proposed `score()` function**:
```js
// Graduated scoring: position 0 gets 4 pts, 1 gets 3, 2 gets 2, 3 gets 1
const SCORE_WEIGHTS = [4, 3, 2, 1]

// A meme has valid personality if it exists, is non-empty, and doesn't start with "EDIT"
function hasValidPersonality(meme) {
  return (
    meme &&
    meme.personality &&
    meme.personality.trim() !== '' &&
    !meme.personality.startsWith('EDIT')
  )
}

function score(picks) {
  const totals = {}

  // Accumulate points — skip any meme ID that doesn't exist in the collection
  picks.forEach((opt) =>
    opt.memes.forEach((id, n) => {
      const meme = getMeme(id)
      if (!meme) return // graceful skip of orphaned references
      const weight = SCORE_WEIGHTS[n] || 0
      if (weight > 0) totals[id] = (totals[id] || 0) + weight
    })
  )

  // Sort all memes by total score descending
  const ranked = [...memes].sort(
    (a, b) => (totals[b.id] || 0) - (totals[a.id] || 0)
  )

  // Winner: first meme with valid personality text
  const winner = ranked.find((m) => hasValidPersonality(m)) || ranked[0]

  // Runner-ups: next 5 memes with valid personality after the winner
  const winnerIdx = ranked.indexOf(winner)
  const runnerUps = ranked
    .slice(winnerIdx + 1)
    .filter((m) => hasValidPersonality(m))
    .slice(0, 5)

  return { winner, runnerUps, totals }
}
```

**Changes to Quiz.jsx component**:

- Remove the separate inline sorting for `ranked` — now returned by `score()`
- Use `result.runnerUps` instead of `ranked.slice(1, 4)`
- Update the runner-up rendering from `ranked.slice(1, 4)` to `result.runnerUps`
- The `localStorage.setItem` call in `choose()` already uses `winner.id` from `score(next)` — works with new return shape
- Remove unused `getMeme` import if not used elsewhere (it IS used in the new `score()` function, so keep it)

## Data Models

### Quiz Question Structure (unchanged shape, expanded content)

```js
{
  q: string,           // The question prompt
  options: [           // 4 options per question
    {
      text: string,    // The answer text
      memes: string[]  // 4 meme IDs per option (was 2)
    }
  ]
}
```

### Meme Object (unchanged shape, 2 typos fixed)

```js
{
  id: string,          // unique slug identifier
  title: string,        // display title
  wing: string,         // canonical wing slug (avant-garde | social-realism | existential-dread | absolute-nonsense)
  image: string,        // path to media file
  source: string,       // attribution
  circa: string,        // date/era
  abstract: string,     // long-form description
  personality: string,  // quiz result personality text
}
```

### Wing Object (unchanged)

```js
{
  slug: string,        // canonical slug
  name: string,        // full display name
  short: string,       // abbreviated name for badges
  subtitle: string,    // category subtitle
  description: string, // wing description
}
```

### Score Result (new shape)

```js
{
  winner: Meme,         // top-ranked meme with valid personality
  runnerUps: Meme[],   // next 5 ranked memes with valid personality
  totals: { [id: string]: number }  // point totals for all memes
}
```

## Meme Distribution Algorithm

### Problem

137 memes need to be distributed across 8 questions × 4 options × 4 meme slots = 128 total slots. Since 128 < 137, we need some overlap (memes appearing in multiple options) to cover all 137.

### Wing Proportions

| Wing | Meme Count | Proportion | Target Slots |
|------|-----------|------------|--------------|
| avant-garde | 67 | 48.9% | ~63 |
| social-realism | 21 | 15.3% | ~20 |
| existential-dread | 25 | 18.2% | ~23 |
| absolute-nonsense | 24 | 17.5% | ~22 |
| **Total** | **137** | **100%** | **~128** |

### Distribution Strategy

**Question theming**: Each question maps to a personality theme. The 4 options within a question each lean toward one wing's personality archetype, but include memes from other wings for overlap:

1. **Friday night energy** — avant-garde (performance), social-realism (advocacy), absolute-nonsense (chaos), existential-dread (exhaustion)
2. **Conflict response** — avant-garde (theatrical), existential-dread (internal), social-realism (righteous), absolute-nonsense (absurd)
3. **Party behavior** — avant-garde (dramatic), absolute-nonsense (group chaos), existential-dread (observer), social-realism (mover)
4. **Energy type** — existential-dread (quietly unhinged), avant-garde (theatrical), absolute-nonsense (chaotic neutral), avant-garde (viral)
5. **Self-description** — social-realism (receipts), avant-garde (cinematic), avant-garde (viral peak), absolute-nonsense (esophagus)
6. **Work/school attitude** — existential-dread (burnout), social-realism (hustle), absolute-nonsense (coping), avant-garde (performance)
7. **Social media behavior** — avant-garde (performance), absolute-nonsense (shitposting), existential-dread (doomscrolling), social-realism (activism)
8. **Life philosophy** — existential-dread (acceptance), avant-garde (drama), social-realism (justice), absolute-nonsense (nonsense)

**Slot allocation per question**: Each option gets 4 memes. The primary 1-2 memes align with the option's thematic wing; the remaining 2-3 memes are drawn from other wings to create overlap and ensure full coverage.

**Coverage guarantee**: After thematic assignment, verify that every meme ID appears in at least one option. Any remaining uncovered memes are distributed into options that share their wing, padding the 3rd or 4th meme slot.

### Scoring Differentiation

With graduated scoring (4, 3, 2, 1), a meme placed at position 0 in one option gets 4 points from that selection. A meme at position 3 gets 1 point. This creates natural differentiation:

- Memes strongly associated with an answer get position 0 (4 pts)
- Tangentially related memes get position 1-2 (3-2 pts)
- Memes added for coverage get position 3 (1 pt)

This ensures different answer combinations produce different winners (Req 4.1, 4.2).

### Tie Handling

Ties in the current system are broken by the original array order (stable sort). The new system preserves this behavior — `Array.prototype.sort` in modern JS engines is stable, so memes with equal scores retain their `memes.js` order. This is deterministic and acceptable.

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Full Meme Coverage

*For any* Meme in `src/data/memes.js`, that Meme's ID SHALL appear in at least one Quiz Option's `memes` array across all Quiz Questions in `src/data/quiz.js`.

**Validates: Requirements 1.1, 1.3, 1.4**

### Property 2: Winner Has Non-Zero Score

*For any* valid answer combination (one option selected per question), the Score Function SHALL produce a winner with a strictly positive point total, and the winner's score SHALL be strictly higher than at least half of all other Memes' scores.

**Validates: Requirements 1.2, 4.3**

### Property 3: All Wings Represented in Multiple Questions

*For each* of the four Wings (avant-garde, social-realism, existential-dread, absolute-nonsense), at least two distinct Quiz Questions SHALL reference at least one Meme from that Wing.

**Validates: Requirements 2.1, 2.2**

### Property 4: Proportional Wing Distribution

*For each* Wing, the number of meme slots in the Quiz allocated to that Wing SHALL be within ±15% of the Wing's proportional share of total Memes (Wing meme count / 137 × total quiz slots).

**Validates: Requirements 2.3**

### Property 5: Wing-Specific Winner Achievable

*For each* of the four Wings, there SHALL exist at least one answer combination where the winning Meme belongs to that Wing.

**Validates: Requirements 2.4**

### Property 6: Valid Wing Slugs

*For any* Meme in `src/data/memes.js`, `getWing(meme.wing)` SHALL return a non-null Wing object with a matching slug. No Meme SHALL have a wing slug of `avat-garde` or `social-reaslim`.

**Validates: Requirements 3.1, 3.2**

### Property 7: Scoring Diversity

*For* the set of all possible answer combinations, the Score Function SHALL produce more than one unique winner across those combinations. No single Meme SHALL be the winner for all possible answer combinations.

**Validates: Requirements 4.1, 4.2, 4.4**

### Property 8: Personality Skip in Winner Selection

*For any* answer combination where the highest-scoring Meme lacks valid personality text (empty, null, or starting with "EDIT"), the Score Function SHALL select the next highest-ranked Meme with valid personality text as the winner instead.

**Validates: Requirements 7.1, 7.3**

### Property 9: Orphaned Reference Handling

*For any* Quiz Option that references a Meme ID not present in `src/data/memes.js`, the Score Function SHALL skip that reference without crashing and SHALL continue scoring remaining valid references. No Quiz Option SHALL reference a Meme ID that does not exist in `src/data/memes.js` after the expansion.

**Validates: Requirements 8.2, 8.3, 8.4**

## Error Handling

### Orphaned Meme References (Req 8.3, 8.4)

The `score()` function calls `getMeme(id)` for each meme ID in a selected option. If `getMeme` returns `undefined` (ID doesn't exist in the collection), the function skips that ID and continues processing remaining IDs. This prevents a single bad reference from crashing the entire quiz.

```js
opt.memes.forEach((id, n) => {
  const meme = getMeme(id)
  if (!meme) return // skip orphaned reference
  // ... accumulate points
})
```

### Missing Personality Text (Req 7.3)

The `hasValidPersonality()` helper checks three conditions:
1. `meme.personality` exists and is truthy
2. It's not empty after trimming whitespace
3. It doesn't start with `"EDIT"` (placeholder marker)

The winner selection uses `ranked.find(hasValidPersonality)` to skip memes without valid personality. If no meme has valid personality (edge case), it falls back to `ranked[0]`.

### Wing Lookup Failures (Req 3.1)

After fixing the 2 typos, all wing slugs are canonical. The existing `getWing()` function returns `undefined` for unknown slugs. The `score()` function and result display code already handle `null`/`undefined` wing gracefully (fallback color `#C8102E`). With typos fixed, this path is no longer triggered for valid memes.

### Ties in Scoring

When multiple memes have the same total score, the stable sort preserves the order from `memes.js`. This is deterministic — the same answer combination always produces the same winner. No randomization is needed.

## Testing Strategy

### Dual Testing Approach

**Unit tests** verify specific examples, edge cases, and error conditions.
**Property tests** verify universal properties across many generated inputs.

Both are complementary and necessary for comprehensive coverage.

### Test Framework

The project uses Vite. Tests should use **Vitest** with the **fast-check** library for property-based testing.

- Vitest: `npm install -D vitest`
- fast-check: `npm install -D fast-check`
- Run tests: `npx vitest --run` (non-watch mode)

### Unit Tests

| Test | Description | Requirement |
|------|-------------|-------------|
| Wing typo fixes | Verify `goodness-gracious.wing === 'avant-garde'` and `saan-niyo-siya-dalahen.wing === 'social-realism'` | 3.3 |
| hasValidPersonality edge cases | Test with null, empty string, "EDIT: placeholder", valid text | 7.2 |
| Score function basic | Run score() with known picks, verify expected winner | 4.1 |
| Orphaned reference | Inject a fake ID into picks, verify no crash | 8.3 |
| Question count | Verify `questions.length >= 5 && <= 10` | 5.1 |
| Runner-up count | Verify `result.runnerUps.length >= 3 && <= 5` | 6.3 |
| Graduated scoring | Verify position 0 → 4 pts, 1 → 3, 2 → 2, 3 → 1 | — |

### Property-Based Tests

Each property test runs a minimum of 100 iterations with randomized inputs. Tests are tagged with the design property they validate.

| Property | Test Description | Tag |
|----------|-----------------|-----|
| Property 1 | Generate all meme IDs, verify each appears in quiz options | `Feature: quiz-meme-expansion, Property 1: Full Meme Coverage` |
| Property 2 | Generate random answer combos, verify winner score > 0 and beats majority | `Feature: quiz-meme-expansion, Property 2: Winner Has Non-Zero Score` |
| Property 3 | Map quiz meme IDs to wings, verify each wing appears in ≥2 questions | `Feature: quiz-meme-expansion, Property 3: All Wings Represented` |
| Property 4 | Count slots per wing, verify proportional within ±15% | `Feature: quiz-meme-expansion, Property 4: Proportional Wing Distribution` |
| Property 5 | For each wing, construct wing-favoring combo, verify winner from that wing | `Feature: quiz-meme-expansion, Property 5: Wing-Specific Winner Achievable` |
| Property 6 | For all memes, verify getWing returns non-null and slug matches | `Feature: quiz-meme-expansion, Property 6: Valid Wing Slugs` |
| Property 7 | Generate many random combos, verify multiple unique winners | `Feature: quiz-meme-expansion, Property 7: Scoring Diversity` |
| Property 8 | Mock top meme without personality, verify winner has valid personality | `Feature: quiz-meme-expansion, Property 8: Personality Skip` |
| Property 9 | Inject non-existent IDs in picks, verify no crash and valid refs scored | `Feature: quiz-meme-expansion, Property 9: Orphaned Reference Handling` |

### Test File Structure

```
src/data/__tests__/quiz.test.js       — quiz data property tests
src/data/__tests__/memes.test.js      — meme data integrity tests
src/pages/__tests__/Quiz.test.js      — score function tests
```

## File-by-File Change List

### `src/data/memes.js`

1. **Fix wing typo on `goodness-gracious`** (line ~305): Change `wing: 'avat-garde'` to `wing: 'avant-garde'`
2. **Fix wing typo on `saan-niyo-siya-dalahen`** (line ~1052): Change `wing: 'social-reaslim'` to `wing: 'social-realism'`

### `src/data/quiz.js`

1. **Expand existing 5 questions**: Each option's `memes` array grows from 2 entries to 4, adding 2 more meme IDs per option
2. **Add 3 new questions** (Q6, Q7, Q8): Each with 4 options × 4 memes
3. **Ensure full coverage**: Every meme ID from `memes.js` appears in at least one option
4. **Fix orphaned reference**: Replace `petsa-de-peligro` (doesn't exist in memes.js) with a valid meme ID
5. **Distribute by wing**: Memes allocated proportionally — avant-garde ~63 slots, social-realism ~20, existential-dread ~23, absolute-nonsense ~22
6. **No orphaned references**: All meme IDs in quiz options must exist in `memes.js`

### `src/pages/Quiz.jsx`

1. **Update `score()` function**:
   - Replace 2/1 point scoring with graduated `SCORE_WEIGHTS = [4, 3, 2, 1]`
   - Add `getMeme(id)` lookup before scoring — skip if meme doesn't exist
   - Add `hasValidPersonality()` helper
   - Winner selection: `ranked.find(hasValidPersonality)` instead of `ranked[0]`
   - Return `runnerUps` array (5 memes with valid personality) instead of separate inline sort
2. **Update result rendering**:
   - Use `result.runnerUps` instead of computing `ranked` separately
   - Change `ranked.slice(1, 4)` to `result.runnerUps` (5 items)
   - Remove the duplicate sort logic (was computing `ranked` twice)
3. **Remove unused import**: The `getMeme` import is now used in `score()`, so it stays. Remove the unused `w` variable in the runner-up map (lint warning).

### New Files

- `src/data/__tests__/quiz.test.js` — property-based and unit tests for quiz data
- `src/data/__tests__/memes.test.js` — data integrity tests for memes
- `src/pages/__tests__/Quiz.test.js` — score function tests

### `package.json`

Add dev dependencies:
```json
{
  "devDependencies": {
    "vitest": "^2.0.0",
    "fast-check": "^3.0.0"
  }
}
```

## Design Decisions and Rationale

### Why 8 questions × 4 memes per option (128 slots)?

- 137 memes need coverage. 128 slots means most memes appear once, with ~9 appearing twice for overlap.
- 5 questions (current) × 4 memes = 80 slots — not enough for 137 memes.
- 10 questions × 4 memes = 160 slots — exceeds the 10-question max but adds quiz fatigue.
- 8 questions keeps the quiz under 3 minutes (Req 5.3) while providing 128 slots.
- Some strategic overlap (memes in multiple options) creates scoring differentiation and ensures that different answer combinations produce different winners (Req 4.1).

### Why graduated scoring (4, 3, 2, 1) instead of 2, 1?

- With 4 memes per option, a binary 2/1 split would only differentiate the first 2 positions.
- Graduated scoring gives each position a distinct weight, creating finer ranking differentiation.
- A meme at position 0 in one option and position 3 in another gets 4 + 1 = 5 points. A meme at position 1 in both gets 3 + 3 = 6 points. This creates meaningful separation.
- The scoring algorithm remains generic — `SCORE_WEIGHTS[n]` works for any array length. If an option has fewer than 4 memes, positions beyond the array get 0 points (handled by `|| 0` fallback).

### Why not add new utility files?

- The changes are contained to 3 existing files. Adding abstraction layers for a one-time data expansion adds complexity without benefit.
- The `score()` function is self-contained in Quiz.jsx and doesn't need extraction.
- `hasValidPersonality()` is small enough to inline as a helper within the same file.

### Why keep the existing quiz interaction pattern?

- Requirement 5.4 explicitly requires maintaining the current one-question-at-a-time, multiple-choice pattern.
- The Framer Motion animations, progress bar, and option styling all work as-is.
- Only the result rendering changes (runner-up count, personality skip logic).
