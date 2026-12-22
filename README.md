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
