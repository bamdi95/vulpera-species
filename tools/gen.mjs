import fs from "node:fs";
const M = "vulpera-species", P = "vulpera";
const now = Date.now();
const stats = { coreVersion: "14.368", systemId: "dnd5e", systemVersion: "6.1.2", createdTime: now, modifiedTime: now, lastModifiedBy: null, duplicateSource: null, exportSource: null, compendiumSource: null };
const uuid = id => `Compendium.${M}.${P}.Item.${id}`;
const ids = { species: "vulperaSpecies00", folder: "vulperaTraitsFld", dark: "vulperaDarkvisio", fire: "vulperaFireResis", nose: "vulperaNoseTroub", nimble: "vulperaNimblenes" };

const feat = (id, name, identifier, img, html, extra = {}) => ({
  _id: id, name, type: "feat", img, folder: ids.folder, sort: 0, ownership: { default: 0 }, flags: {}, effects: [],
  system: {
    activities: {}, uses: { spent: 0, recovery: [], max: "" },
    description: { value: html, chat: "" },
    source: { custom: "Vulpera", rules: "2024", book: "", license: "", revision: 1 },
    enchant: {}, type: { value: "race", subtype: "" },
    prerequisites: { level: null, items: [], repeatable: false },
    properties: [], requirements: "Vulpera", identifier, advancement: {}, crewed: false
  },
  _stats: stats, _key: `!items!${id}`, ...extra
});

const items = [];
items.push(feat(ids.dark, "Darkvision", "vulpera-darkvision", "icons/magic/perception/eye-ringed-glow-angry-red.webp",
  "<p>You have Darkvision with a range of 60 feet.</p>"));

const fire = feat(ids.fire, "Fire Resistance", "vulpera-fire-resistance", "icons/magic/fire/flame-burning-hand-orange.webp",
  "<p>You have Resistance to Fire damage.</p>");
fire.system.advancement = { vulpFireTraitAdv: { _id: "vulpFireTraitAdv", type: "Trait",
  configuration: { mode: "default", allowReplacements: false, grants: ["dr:fire"], choices: [] },
  value: { chosen: [] }, level: 0, hint: "<p>You have Resistance to Fire damage.</p>", name: "", flags: {} } };
items.push(fire);

items.push(feat(ids.nose, "Nose for Trouble", "nose-for-trouble", "icons/creatures/mammals/dog-husky-white-blue.webp",
  "<p>The first time you take damage after you roll Initiative, you reduce the damage you take by your level (to a minimum of 0 damage).</p>" +
  "<section class=\"secret\"><p><strong>Automation</strong></p><p>When Initiative is rolled, the Vulpera Species module adds a temporary effect " +
  "that reduces damage by your character level (<code>system.traits.dm.amount.ALL</code>). NPCs use their CR, rounded down, minimum 1. It is removed after the first damage you take, or when combat ends.</p></section>"));

const nimble = feat(ids.nimble, "Vulpera Nimbleness", "vulpera-nimbleness", "icons/skills/movement/figure-running-gray.webp",
  "<p>You can move through the space of any creature that is a size larger than you, but you can't stop in the same space.</p>");
nimble.effects = [{
  _id: "vulpNimbleEffect", name: "Vulpera Nimbleness", img: "icons/skills/movement/figure-running-gray.webp",
  origin: uuid(ids.nimble), type: "base", disabled: false, transfer: true, statuses: [], sort: 0, description: "", tint: "#ffffff",
  system: { changes: [{ _id: "vulpNimbleChange", key: "flags.dnd5e.halflingNimbleness", value: true, type: "override", phase: "initial", priority: null }] },
  duration: { value: null, units: "seconds", expiry: null, expired: false }, start: null, showIcon: 1, folder: null,
  flags: {}, _stats: stats, _key: `!items.effects!${ids.nimble}.vulpNimbleEffect`
}];
items.push(nimble);

const embed = id => `<p>@Embed[${uuid(id)} caption=false cite=false nameStyle=inline]</p>`;
items.push({
  _id: ids.species, name: "Vulpera", type: "race", img: "icons/creatures/mammals/humanoid-cat-skulking-teal.webp",
  folder: null, sort: 0, ownership: { default: 0 }, flags: {}, effects: [],
  system: {
    description: { value: "<h3>Vulpera Traits</h3><p><strong>Creature Type:</strong> Humanoid<br><strong>Size:</strong> Small (about 4–5 feet tall)<br><strong>Speed:</strong> 30 feet</p><p>As a Vulpera, you have these special traits.</p>" +
      [ids.dark, ids.fire, ids.nose, ids.nimble].map(embed).join(""), chat: "" },
    source: { custom: "Vulpera", rules: "2024", book: "", license: "", revision: 1 },
    advancement: {
      vulpSizeAdvance0: { _id: "vulpSizeAdvance0", type: "Size", configuration: { sizes: ["sm"] }, level: 0, hint: "Small (about 4-5 feet tall)", value: {}, name: "", flags: {} },
      vulpTraitsGrant0: { _id: "vulpTraitsGrant0", type: "ItemGrant",
        configuration: { items: [ids.dark, ids.fire, ids.nose, ids.nimble].map(id => ({ optional: false, sort: 0, uuid: uuid(id) })), optional: false, spell: null, sorting: "a" },
        value: {}, level: 0, hint: "", name: "Vulpera Traits", flags: {} }
    },
    movement: { units: null, hover: false, speeds: { walk: "30" }, ignoredDifficultTerrain: [] },
    senses: { units: null, special: "", ranges: { darkvision: 60, blindsight: null, tremorsense: null, truesight: null } },
    type: { value: "humanoid", custom: "", subtype: "" },
    identifier: "vulpera"
  },
  _stats: stats, _key: `!items!${ids.species}`
});

const folder = { _id: ids.folder, name: "Vulpera Traits", type: "Item", folder: null, sorting: "a", sort: 0, color: null, description: "", flags: {}, _stats: stats, _key: `!folders!${ids.folder}` };

fs.writeFileSync(`src/vulpera/_folder.json`, JSON.stringify(folder, null, 2));
for (const it of items) fs.writeFileSync(`src/vulpera/${it.system.identifier}.json`, JSON.stringify(it, null, 2));
