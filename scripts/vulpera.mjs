/**
 * Vulpera Species – Nose for Trouble automation (Foundry v14, dnd5e 6.x, Midi-QOL).
 *
 * When a creature that has the "Nose for Trouble" feature (identifier: nose-for-trouble) gets an
 * initiative value, it receives a temporary effect that reduces the damage it takes by its character
 * level, using the dnd5e damage modification pool (system.traits.dm.amount.ALL). The pool is shared
 * across damage types and is applied before resistance, as in the 2024 rules. The effect is removed after the first damage it takes, or when combat ends.
 */

const MODULE_ID = "vulpera-species";
const log = (...args) => console.log(`${MODULE_ID} |`, ...args);
const FEATURE_IDENTIFIER = "nose-for-trouble";

/**
 * Character level for PCs. NPCs have no level, so they use their CR (rounded down, minimum 1).
 */
function getLevel(actor) {
  const level = actor.system.details?.level;
  if ( level ) return level;
  const cr = Number(actor.system.details?.cr);
  return Number.isFinite(cr) ? Math.max(1, Math.floor(cr)) : 0;
}

const findFeature = actor => actor?.items.find(i => i.system?.identifier === FEATURE_IDENTIFIER);
const noseEffects = actor => actor?.effects.filter(e => e.getFlag(MODULE_ID, "noseForTrouble")) ?? [];

async function removeNoseEffects(actor) {
  const ids = noseEffects(actor).map(e => e.id).filter(id => actor.effects.has(id));
  if ( !ids.length ) return;
  try {
    await actor.deleteEmbeddedDocuments("ActiveEffect", ids);
  } catch(err) {
    // Another client (or DAE's isDamaged expiry) may have removed it first.
    console.debug(`${MODULE_ID} | Nose for Trouble effect already removed`, err);
  }
}

/* Apply when initiative is set (sheet roll, combat tracker roll, or manual entry). */
Hooks.on("updateCombatant", async (combatant, changes) => {
  if ( !game.user.isActiveGM ) return;
  if ( !("initiative" in changes) || (changes.initiative === null) ) return;
  if ( combatant.getFlag(MODULE_ID, "noseForTroubleUsed") ) return; // once per combat, ignores rerolls

  const actor = combatant.actor;
  const feature = findFeature(actor);
  if ( !feature ) return;

  const level = getLevel(actor);
  log(`Initiative set for ${actor.name}, level ${level}`);
  if ( !level ) return;

  await combatant.setFlag(MODULE_ID, "noseForTroubleUsed", true);
  if ( noseEffects(actor).length ) return;

  const [effect] = await actor.createEmbeddedDocuments("ActiveEffect", [{
    name: feature.name,
    img: feature.img,
    origin: feature.uuid,
    description: `<p>Reduce the next damage you take by ${level}.</p>`,
    system: {
      changes: [{ key: "system.traits.dm.amount.ALL", type: "override", value: String(-level), phase: "initial" }]
    },
    flags: {
      dae: { specialDuration: ["isDamaged"] },
      [MODULE_ID]: { noseForTrouble: true }
    }
  }]);
  log(`Applied Nose for Trouble to ${actor.name}`, effect, "dm.amount:", actor.system.traits?.dm?.amount);
});

/* Fallback expiry: damage applied through the dnd5e system (e.g. chat card damage buttons). */
Hooks.on("dnd5e.applyDamage", async (actor, amount) => {
  if ( amount < 0 ) return; // healing
  if ( !actor?.isOwner ) return;
  if ( noseEffects(actor).length ) log(`${actor.name} took ${amount} damage, removing Nose for Trouble`);
  await removeNoseEffects(actor);
});

/* Clean up if combat ends before the creature was hit. */
Hooks.on("deleteCombat", async combat => {
  if ( !game.user.isActiveGM ) return;
  for ( const combatant of combat.combatants ) {
    if ( combatant.actor ) await removeNoseEffects(combatant.actor);
  }
});
