# Character Manifesto

A Foundry Virtual Tabletop V14 module for the D&D 5e system. It adds a player-editable Character Manifesto and customizable fillable story tracks directly to Character Actor sheets.

## Manifest installation URL

After the first GitHub release has been created, paste this into Foundry's **Install Module** window:

```text
https://github.com/hoeytherac/thegrandblooming/releases/latest/download/module.json
```

Foundry will read that manifest and download the matching release ZIP automatically.

## Included fields

- Character Name, pulled from the Actor
- Pronouns
- Manifesto: the character's short mission in life
- Why: why they want it
- Obstacle: what stands in the way
- Approach: how they plan to overcome it

## Story tracks

Every character starts with a 0–5 **Motivation** track. Owners can:

- drag the range slider
- click a numbered step
- rename the track
- type a new maximum from 1–20
- add additional custom tracks
- remove tracks

All content is stored on the Actor under:

```text
flags.character-manifesto.manifesto
```

## First-time GitHub setup

1. Create a **public** GitHub repository named `thegrandblooming` under the `hoeytherac` account.
2. Upload the contents of this project to the root of the repository. `module.json` must be visible on the repository's main page, not inside another folder.
3. Open the repository's **Actions** tab.
4. Select **Build Foundry Release**.
5. Choose **Run workflow** and enter `0.1.0`.
6. Wait for the action to finish. It will create release `v0.1.0` and attach:
   - `module.json`
   - `character-manifesto-v0.1.0.zip`
7. Paste the Manifest installation URL above into Foundry.

If GitHub asks whether workflows may run, enable Actions for the repository. The included workflow uses GitHub's built-in token and requires no secret keys.

## Publishing an update

1. Edit and upload your changed files.
2. Open **Actions → Build Foundry Release → Run workflow**.
3. Enter a higher version, such as `0.1.1` or `0.2.0`.
4. The workflow rewrites the release copy of `module.json`, creates the matching ZIP, and publishes the new GitHub release.

Foundry's **Check for Update** function uses the stable `releases/latest/download/module.json` address and compares its version with the installed version.

## Manual release option

The `github-release` download provided with the project contains release assets that can be uploaded manually to a GitHub release tagged `v0.1.0`.

## Compatibility

- Foundry Virtual Tabletop: V14
- D&D 5e system: 5.3.0 or newer within the 5.3 line
- Official ApplicationV2 character sheet is the primary target
- Third-party sheets receive a header-button fallback when possible

## Module API

```js
const api = game.modules.get("character-manifesto").api;

// Open for a selected token, assigned character, Actor, or Actor UUID.
api.open();
api.open(actor);
api.open(actor.uuid);

// Read or replace data.
const data = api.getData(actor);
await api.setData(actor, data);

// Set one track by id.
await api.setBar(actor, "motivation", 4);
```

## Notes

Players can edit the panel only when they own the Actor. Updates are saved as Actor flags and do not alter D&D 5e system data.
