# Vulpera Species (Foundry VTT, dnd5e)

Vulpera species for D&D 5e (2024 rules) on Foundry VTT v14 / dnd5e 6.x.

- **Species:** Humanoid, Small, walk 30 ft, darkvision 60 ft
- **Fire Resistance:** granted through a Trait advancement
- **Vulpera Nimbleness:** sets `flags.dnd5e.halflingNimbleness`, so larger hostile creatures don't block movement
- **Nose for Trouble:** when initiative is rolled, adds a temporary effect that reduces damage by character level (`system.traits.dm.amount.ALL`, shared across damage types, applied before resistance). It is removed after the first damage taken (DAE `isDamaged`, plus a fallback on dnd5e damage application) or when combat ends.

Recommended: DAE (with Midi-QOL). Works without Midi too.

## Install

Manifest URL:

```
https://github.com/bamdi95/vulpera-species/releases/latest/download/module.json
```

On The Forge: Bazaar → Install From Manifest.

## Development

`src/` holds the item JSON (generated: edit `tools/gen.mjs`, then run `node tools/gen.mjs`).
`packs/` and `vulpera-species.zip` are build output and are not committed.

```
npm install
npm run build
```

## Releasing

1. Merge your changes into `main` through a pull request.
2. On GitHub: **Releases → Draft a new release**.
3. Create a new tag `vX.Y.Z` (e.g. `v1.0.5`) on `main`, write the release notes, and publish.
4. The **Release** workflow sets `version`, `manifest` and `download` in `module.json` from the tag,
   builds the pack and zip, and attaches `module.json` and `vulpera-species.zip` to the release.
5. Foundry / the Forge pick up the update from the latest release's `module.json`.

Versioning: patch (`1.0.x`) for fixes, minor (`1.x.0`) for new features, major (`x.0.0`) for changes
that break existing characters or worlds.
