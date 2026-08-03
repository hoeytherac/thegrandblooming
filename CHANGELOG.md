# Changelog

## 0.3.1

- Versioned the profile script and stylesheet filenames so Foundry cannot reuse the cached pre-redesign assets.
- Preserved the v0.3.0 Grand Blooming visual redesign and single right-side profile launcher.

## 0.3.0

- Restyled the character chronicle to match the Living Campaign Journal's Grand Blooming theme.
- Added the blue floral and butterfly banner, midnight-blue panels, luminous blue accents, and gold headings.
- Removed the upper-left fallback launcher that could cover the actor sheet's Edit button.
- Kept one profile launcher in the character sheet's right-side window controls.
- Added the theme asset to the release package.

## 0.2.6

- Restored real checkbox inputs for every “all that apply” section.
- Replaced the pill-button interface with larger 18-pixel checkbox squares.
- Preserved independent multi-selection through native checkbox state.
- Prevented Foundry and D&D 5e theme rules from visually distorting the checkboxes.
- Changed relationship cards to two columns so labels no longer bulge outside their cards.
- Increased spacing and minimum widths for compact choice groups.

## 0.2.5

- Fixed multi-select fields so every applicable answer can remain selected.
- Serialized Actor flag saves to prevent an older save response from overwriting newer clicks.
- Kept the custom aligned toggle-button styling introduced in 0.2.4.
- Continued using stable asset paths: `scripts/profile.mjs` and `styles/profile.css`.

## 0.2.4

- Restored the module using stable, unversioned asset paths.
- Ensured `scripts/profile.mjs` and `styles/profile.css` are included in the release package.
- Added release validation so GitHub Actions fails before publishing if a manifest-referenced file is missing.
- Retained the custom profile toggles and alignment work from 0.2.3.
