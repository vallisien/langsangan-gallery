# Tasks: Quiz Meme Expansion

## Task 1: Fix wing slug typos in memes.js
- [x] Fix `goodness-gracious` wing from `avat-garde` to `avant-garde`
- [ ] Fix `saan-niyo-siya-dalahen` wing from `social-reaslim` to `social-realism`
- [~] Verify all wing slugs match canonical slugs from the `wings` array

## Task 2: Expand quiz.js to cover all 137 memes
- [~] Expand existing 5 questions: each option's `memes` array from 2 to 4 entries
- [~] Add 3 new questions (Q6, Q7, Q8) with 4 options × 4 memes each
- [~] Fix orphaned reference: replace `petsa-de-peligro` with a valid meme ID
- [~] Ensure every meme ID from memes.js appears in at least one option
- [~] Distribute memes proportionally by wing (avant-garde ~63 slots, social-realism ~20, existential-dread ~23, absolute-nonsense ~22)
- [~] Ensure each wing appears in multiple questions
- [~] Ensure no orphaned references (all IDs in quiz.js exist in memes.js)
- [~] Update the file comment to reflect the new scoring system

## Task 3: Update Quiz.jsx scoring and result display
- [~] Replace 2/1 point scoring with graduated `SCORE_WEIGHTS = [4, 3, 2, 1]`
- [~] Add `hasValidPersonality()` helper function
- [~] Update `score()` to skip orphaned meme IDs using `getMeme(id)` lookup
- [~] Update winner selection to use `hasValidPersonality()` filter
- [~] Return `runnerUps` array (5 memes) from `score()` instead of computing inline
- [~] Update result rendering to use `result.runnerUps` instead of `ranked.slice(1, 4)`
- [~] Remove the duplicate inline sort logic for `ranked`
- [~] Remove unused `w` variable in runner-up map
- [~] Verify the component builds without errors
