# Changelog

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
