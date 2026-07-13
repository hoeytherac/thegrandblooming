# Character Profile

A Foundry VTT v14 module for D&D 5e that opens a full-size, Actor-linked character profile workbook.

## Install

Use this manifest URL in Foundry's Install Module dialog:

`https://github.com/hoeytherac/thegrandblooming/releases/latest/download/module.json`

## Updating the GitHub repository

Upload the contents of the GitHub-ready archive into the repository root and **replace** the existing files. Do not upload the archive as a separate patch folder.

The repository root must include:

- `module.json`
- `scripts/profile.mjs`
- `styles/profile.css`
- `lang/en.json`
- `.github/workflows/build-release.yml`

## Checkbox behavior

Version 0.2.6 restores checkbox controls. Each option is a real independent checkbox, so every section marked “all that apply” supports multiple selections. The native checkbox is visually clipped and paired with a module-owned 18-pixel square, preventing Foundry or D&D 5e themes from distorting it.
