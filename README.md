# Character Profile for Foundry VTT

A full-size D&D 5e character profile workbook inspired by printable character-development sheets. The profile is attached to a Character Actor's data, but it opens in its own large, resizable Foundry window instead of being squeezed into the D&D character sheet layout.

## Features

- Opens from an address-card button in the character sheet header.
- Uses the Actor portrait automatically.
- Saves all answers to the Actor under `flags.character-manifesto.profile`.
- Respects Actor ownership. Owners and GMs may edit; other users receive a read-only view.
- Autosaves text, checkboxes, relationships, and meters.
- Supports draggable range controls and clickable numbered meter boxes.
- Preserves and migrates answers from the older Character Manifesto release.

## Included Sections

- Character identity and visual details
- Character manifesto: mission, why, obstacle, and approach
- Personality
- Character archetypes
- Relationships
- Values
- Moral boundaries
- Fears and vulnerabilities
- Past and inner conflict
- Favored time of day
- Associated elements
- Visual motifs
- Behavior under pressure, when hurt, and when showing affection
- Motivations, current objective, and secret desire
- Character meters
- Optional custom tracks

## Installation

Use this manifest URL from Foundry's Add-on Modules installer:

`https://github.com/hoeytherac/thegrandblooming/releases/latest/download/module.json`

## Opening a Profile

Open any D&D 5e player character sheet and click the address-card icon in its window header. If a third-party sheet hides its normal header controls, a small fallback button appears on the sheet itself.

The module also exposes this macro API:

```js
game.modules.get("character-manifesto").api.open(game.user.character);
```

You may also pass a Character Actor or Actor UUID.

## Updating the GitHub Release

Run the repository's **Build Foundry Release** workflow and enter a version such as `0.2.1`. The workflow publishes:

- `module.json`
- `character-profile-v0.2.1.zip`
