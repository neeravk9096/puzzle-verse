# Project memory

## Product intent & audience

- **PuzzleVerse** — puzzle arcade web portal with 10 playable games in one React SPA.
- Audience: casual puzzle players, primarily on mobile browsers; desktop also supported.
- Games implemented: 2048, Memory Match, Tic-Tac-Toe (vs AI), Sliding Tile Puzzle, Wordle-style word guess, Connect Four (vs AI), Color Flood, Minesweeper (8×8), 4×4 Sudoku, Math Sprint (30s timer).
- Monetization scaffolding: sticky top/bottom banner ad slots (`id="banner-ad"`) and an interstitial ad overlay after every win/game-over with a 5-second countdown before Skip unlocks. Ads are placeholders, not real networks.

## Brand personality & voice

- Fun, arcade-y, playful but polished; concise UI copy (e.g. "Play Now", "Back to Arcade").
- Emojis used as game icons/identity on cards.

## Visual design & UX direction

- Dark UI theme, clean and modern; homepage is a 10-card game grid (emoji icon, title, description, Play Now button).
- Consistent per-game top bar: "Back to Arcade" + Restart buttons on every game.
- Touch-first interactions: swipe controls (2048), big tap targets, long-press/right-click for flagging mines.
- PWA: installable, offline-capable, app icon; "Install app" banner shown when browser permits.
- Interstitial overlay pattern shared across all games after game end.

## Decisions, constraints & rationale

- Vite + React SPA; shared game registry and shell components; per-game ad banner slots inside games.
- Sliding Tile Puzzle generated always-solvable; Sudoku limited to easy 4×4 for scope.
- Supabase added for global high scores: win prompts name entry, saves to a shared Top Players leaderboard (works across devices).
- Verified via typecheck; interactive touch feel not yet user-tested.

## Open questions & assumptions

- Touch feel and game difficulty levels unverified by the user on a real device.
- Real ad network integration not yet chosen; slots are placeholders.
- Leaderboard relies on Supabase availability — offline behavior for score saving unclear.
- Word guess uses a static word list; "daily word" rotation semantics not confirmed.