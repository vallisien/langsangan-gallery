# Requirements Document

## Introduction

The Langsangan Gallery quiz ("Which meme are you?") is a personality quiz where users answer questions and receive a meme that matches their personality. Currently, the quiz has 5 questions with 4 options each, and each option references exactly 2 meme IDs (a primary worth 2 points and a secondary worth 1 point). This means only 19 out of 137 total memes can ever appear as a quiz result — 118 memes receive zero points and can never be ranked.

This feature expands the quiz so that all 137 memes are eligible to appear as quiz results. This includes covering every meme across all four wings (avant-garde, social-realism, existential-dread, absolute-nonsense), fixing wing typos that currently break lookups for 2 memes, and ensuring the scoring system produces meaningful rankings for all memes regardless of which options the user selects.

## Glossary

- **Quiz**: The personality quiz component in `src/pages/Quiz.jsx` that presents questions and calculates a meme result
- **Meme**: An exhibit entry in the gallery, defined in `src/data/memes.js`, each with an `id`, `title`, `wing`, `personality`, and other metadata
- **Wing**: One of four gallery categories: `avant-garde`, `social-realism`, `existential-dread`, `absolute-nonsense`
- **Quiz Question**: A prompt with a `q` field (the question text) and an `options` array, defined in `src/data/quiz.js`
- **Quiz Option**: A selectable answer within a question, containing a `text` field and a `memes` array of meme IDs
- **Score Function**: The function in `Quiz.jsx` that accumulates points per meme based on selected options and ranks all memes by total score
- **Primary Meme**: The first meme in an option's `memes` array, worth 2 points in the current scoring system
- **Secondary Meme**: The second meme in an option's `memes` array, worth 1 point in the current scoring system
- **Winner**: The highest-scoring meme after all questions are answered, shown as the user's result
- **Runner-ups**: The top-ranked memes after the winner, shown as "Also close matches"
- **Personality Text**: The `personality` field on each meme, displayed on the quiz result page as the user's personality description

## Requirements

### Requirement 1: Full Meme Coverage in Quiz Scoring

**User Story:** As a quiz taker, I want every meme in the gallery to be eligible as my quiz result, so that the quiz feels comprehensive and my result is a genuine match rather than a limited subset.

#### Acceptance Criteria

1. THE Quiz SHALL assign a non-zero point value to every Meme in `src/data/memes.js` across all answer combinations
2. WHEN a user completes the quiz with any combination of answers, THE Score Function SHALL rank all 137 Memes with distinct, non-zero point totals for at least the top result
3. THE Quiz SHALL ensure that no Meme receives a permanent score of zero across all possible answer combinations
4. FOR ALL Memes in `src/data/memes.js`, THE Quiz SHALL guarantee that at least one Quiz Option in at least one Quiz Question awards points to that Meme

### Requirement 2: Wing Distribution Across Quiz Options

**User Story:** As a quiz taker, I want quiz results to span all four gallery wings, so that my result reflects the full diversity of the meme collection rather than favoring one wing.

#### Acceptance Criteria

1. WHEN distributing Memes across Quiz Questions and Quiz Options, THE Quiz SHALL include Memes from all four Wings: avant-garde, social-realism, existential-dread, and absolute-nonsense
2. THE Quiz SHALL distribute Memes across Quiz Questions such that each Wing is represented in multiple questions, not concentrated in a single question
3. THE Quiz SHALL ensure that each Wing's Memes are distributed across Quiz Options proportionally to the Wing's total Meme count, so that larger wings have proportionally more representation
4. WHEN a user selects answers that consistently favor one Wing, THE Score Function SHALL be able to produce a winner from that Wing

### Requirement 3: Wing Data Integrity

**User Story:** As a developer, I want all meme wing assignments to use valid wing slugs, so that quiz results display correct wing metadata and colors.

#### Acceptance Criteria

1. WHEN the Quiz resolves a winner's Wing, THE Score Function SHALL successfully retrieve Wing metadata for every Meme in `src/data/memes.js`
2. THE Meme data SHALL use only valid Wing slugs from the `wings` array: `avant-garde`, `social-realism`, `existential-dread`, `absolute-nonsense`
3. IF a Meme has a Wing slug that is not exactly identical to one of the four canonical Wing slugs in the `wings` array, THEN THE System SHALL treat that slug as invalid and correct it to the matching canonical slug before quiz scoring occurs, using strict exact-string comparison with no normalization or fuzzy matching

### Requirement 4: Scoring System Fairness

**User Story:** As a quiz taker, I want my result to feel like a genuine personality match, so that the quiz is engaging and replayable with different answers yielding different results.

#### Acceptance Criteria

1. WHEN two different users answer the quiz with different option combinations, THE Score Function SHALL be capable of producing different winners for those combinations
2. THE Quiz SHALL ensure that no single Meme is the winner for all possible answer combinations
3. THE Score Function SHALL produce a ranking where the winner has a strictly higher point total than at least the majority of other Memes
4. WHEN a user retakes the quiz with different answers, THE Score Function SHALL be able to produce a different winner than the previous attempt

### Requirement 5: Quiz Length and User Experience

**User Story:** As a quiz taker, I want the quiz to remain quick and engaging, so that I don't lose interest before seeing my result.

#### Acceptance Criteria

1. THE Quiz SHALL present between 5 and 10 questions total
2. WHEN a user progresses through the quiz, THE Quiz SHALL display a progress indicator showing the current question number and total question count
3. THE Quiz SHALL complete within a reasonable timeframe for a user answering at a normal pace, not exceeding 3 minutes for the full question sequence
4. THE Quiz SHALL maintain the existing question-and-answer interaction pattern (one question at a time with multiple-choice options)

### Requirement 6: Quiz Result Display

**User Story:** As a quiz taker, I want my result to show my matched meme and related memes, so that I can explore more of the gallery based on my personality.

#### Acceptance Criteria

1. WHEN the quiz is completed, THE Quiz SHALL display the winning Meme with its title, image, personality text, wing badge, source, and circa metadata
2. WHEN the quiz is completed, THE Quiz SHALL display runner-up Memes as "Also close matches" with links to their individual exhibit pages
3. THE Quiz SHALL display between 3 and 5 runner-up Memes in the "Also close matches" section
4. WHEN the winning Meme has personality text, THE Quiz SHALL display that text in a dedicated "Your Personality" section
5. WHEN the winning Meme does not have personality text or has placeholder personality text, THE Quiz SHALL omit the "Your Personality" section without breaking the result display

### Requirement 7: Meme Personality Text Completeness

**User Story:** As a quiz taker, I want my result meme to have a personality description, so that the result feels personalized and meaningful.

#### Acceptance Criteria

1. FOR ALL Memes that can appear as a quiz winner, THE Meme data SHALL include a non-empty, non-placeholder personality text
2. IF a Meme's personality text is empty or begins with "EDIT", THEN THE System SHALL flag that Meme as requiring personality text before it can be featured as a quiz winner
3. WHEN a Meme without valid personality text is the top scoring result, THE Quiz SHALL select the next highest-ranked Meme that has valid personality text as the winner instead

### Requirement 8: Quiz Data Maintainability

**User Story:** As a developer, I want the quiz data structure to be maintainable and extensible, so that adding new memes in the future does not require redesigning the scoring system.

#### Acceptance Criteria

1. WHEN new Memes are added to `src/data/memes.js`, THE Quiz SHALL be updatable by adding those Meme IDs to Quiz Option meme arrays without changing the scoring algorithm
2. THE Quiz data in `src/data/quiz.js` SHALL reference Meme IDs that exist in `src/data/memes.js` — no orphaned references
3. THE Score Function SHALL handle cases where a referenced Meme ID in `src/data/quiz.js` does not exist in `src/data/memes.js` without crashing
4. WHEN a Quiz Option references a Meme ID that does not exist in the meme collection, THE Score Function SHALL skip that reference gracefully and continue scoring with valid references
