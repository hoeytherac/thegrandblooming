# Changelog

## 0.2.2

- Replaced every native HTML checkbox with a module-owned toggle button.
- Prevents Foundry and D&D 5e themes from drawing oversized gray checkbox controls.
- Uses fixed 14 px selection boxes with aligned wrapped labels.
- Renamed the JavaScript and stylesheet files for guaranteed browser cache busting.

## 0.2.0

- Replaced the embedded character-sheet panel with a standalone, resizable Character Profile application.
- Added the full character-development workbook layout.
- Added identity, personality, archetype, relationship, values, moral boundary, fear, history, behavior, motivation, and visual-language sections.
- Added fixed character meters and optional custom meters.
- Added migration from the earlier Character Manifesto answers and tracks.
- Added a character-sheet header launcher and third-party-sheet fallback launcher.
- Updated the release workflow to `actions/checkout@v5`.

## 0.2.1

- Rebuilt all selectable checkboxes as module-owned visual controls so Foundry and D&D 5e theme styles can no longer distort them.
- Aligned checkbox squares consistently with the first line of each label.
- Improved spacing and wrapping for long options.
- Changed cramped relationship option groups to two columns inside relationship cards.
