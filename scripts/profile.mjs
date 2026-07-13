const MODULE_ID = "character-manifesto";
const PROFILE_FLAG = "profile";
const LEGACY_FLAG = "manifesto";
const openApps = new Map();

const PERSONALITY = [
  ["calm", "Calm"], ["intense", "Intense"], ["reserved", "Reserved"], ["charismatic", "Charismatic"],
  ["compassionate", "Compassionate"], ["ruthless", "Ruthless"], ["honorable", "Honorable"], ["deceptive", "Deceptive"],
  ["patient", "Patient"], ["impulsive", "Impulsive"], ["proud", "Proud"], ["humble", "Humble"],
  ["calculating", "Calculating"], ["reckless", "Reckless"], ["loyal", "Loyal"], ["independent", "Independent"],
  ["idealistic", "Idealistic"], ["cynical", "Cynical"], ["curious", "Curious"], ["suspicious", "Suspicious"],
  ["playful", "Playful"], ["stoic", "Stoic"], ["protective", "Protective"], ["ambitious", "Ambitious"],
  ["forgiving", "Forgiving"], ["vengeful", "Vengeful"], ["diplomatic", "Diplomatic"], ["confrontational", "Confrontational"],
  ["devout", "Devout"], ["skeptical", "Skeptical"]
];

const ARCHETYPES = [
  ["fallen-heir", "Fallen Heir"], ["exile", "Exile"], ["chosen-one", "Chosen One"], ["reluctant-hero", "Reluctant Hero"],
  ["vengeful-survivor", "Vengeful Survivor"], ["wandering-scholar", "Wandering Scholar"], ["disgraced-noble", "Disgraced Noble"],
  ["cursed-warrior", "Cursed Warrior"], ["outlaw", "Outlaw"], ["devoted-guardian", "Devoted Guardian"],
  ["ambitious-prodigy", "Ambitious Prodigy"], ["haunted-veteran", "Haunted Veteran"], ["redeemed-villain", "Redeemed Villain"],
  ["charming-rogue", "Charming Rogue"], ["faithful-disciple", "Faithful Disciple"], ["forbidden-mage", "Forbidden Mage"],
  ["monster-hunter", "Monster Hunter"], ["lost-royal", "Lost Royal"], ["tragic-romantic", "Tragic Romantic"],
  ["unwilling-vessel", "Unwilling Vessel"]
];

const RELATIONSHIP_ROLES = [
  ["ally", "Ally"], ["friend", "Friend"], ["family", "Family"], ["mentor", "Mentor"],
  ["love", "Love"], ["rival", "Rival"], ["enemy", "Enemy"]
];

const RELATIONSHIP_BONDS = [
  ["trusts", "Trusts"], ["protects", "Protects"], ["fears", "Fears"], ["resents", "Resents"],
  ["admires", "Admires"], ["lies-to", "Lies To"], ["would-die-for", "Would Die For"],
  ["would-kill-for", "Would Kill For"], ["vulnerable-with", "Is Vulnerable With"], ["seeks-approval", "Seeks Approval From"]
];

const VALUES = [
  ["honor", "Honor"], ["loyalty", "Loyalty"], ["compassion", "Compassion"], ["freedom", "Freedom"],
  ["power", "Power"], ["faith", "Faith"], ["justice", "Justice"], ["ambition", "Ambition"]
];

const WILL = [
  ["lie", "Lie"], ["steal", "Steal"], ["threaten", "Threaten"], ["manipulate", "Manipulate"],
  ["betray", "Betray"], ["torture", "Torture"], ["kill", "Kill"], ["break-law", "Break the Law"],
  ["defy-authority", "Defy Authority"], ["forbidden-magic", "Use Forbidden Magic"], ["deal-with-enemy", "Make a Deal with an Enemy"]
];

const WILL_NOT = [
  ["harm-children", "Harm Children"], ["abandon-ally", "Abandon an Ally"], ["break-word", "Break Their Word"],
  ["kill-innocent", "Kill the Innocent"], ["betray-family", "Betray Family"], ["serve-tyrant", "Serve a Tyrant"],
  ["beg-mercy", "Beg for Mercy"], ["forgive-betrayal", "Forgive Betrayal"], ["submit-god", "Submit to a God"],
  ["raise-dead", "Raise the Dead"], ["reveal-secret", "Reveal Their Secret"]
];

const FEARS = [
  ["abandonment", "Abandonment"], ["betrayal", "Betrayal"], ["failure", "Failure"], ["powerlessness", "Powerlessness"],
  ["rejection", "Rejection"], ["losing-control", "Losing Control"], ["becoming-monster", "Becoming a Monster"],
  ["forgotten", "Being Forgotten"], ["death", "Death"], ["immortality", "Immortality"],
  ["divine-judgment", "Divine Judgment"], ["own-power", "Their Own Power"], ["losing-loved-one", "Losing a Loved One"],
  ["discovering-truth", "Discovering the Truth"], ["repeating-past", "Repeating the Past"]
];

const EXPERIENCES = [
  ["noble-upbringing", "Noble Upbringing"], ["poverty", "Poverty"], ["war", "War"], ["exile", "Exile"],
  ["imprisonment", "Imprisonment"], ["religious-training", "Religious Training"], ["magical-education", "Magical Education"],
  ["betrayal", "Betrayal"], ["lost-love", "Lost Love"], ["family-death", "Family Death"], ["failed-duty", "Failed Duty"],
  ["public-disgrace", "Public Disgrace"], ["resurrection", "Resurrection"], ["curse", "Curse"],
  ["prophecy", "Prophecy"], ["supernatural-bargain", "Supernatural Bargain"]
];

const TIMES = [
  ["dawn", "Dawn"], ["morning", "Morning"], ["midday", "Midday"], ["afternoon", "Afternoon"],
  ["dusk", "Dusk"], ["twilight", "Twilight"], ["night", "Night"], ["midnight", "Midnight"]
];

const ELEMENTS = [
  ["fire", "Fire"], ["water", "Water"], ["air", "Air"], ["earth", "Earth"], ["lightning", "Lightning"],
  ["ice", "Ice"], ["light", "Light"], ["shadow", "Shadow"], ["sun", "Sun"], ["moon", "Moon"],
  ["stars", "Stars"], ["death", "Death"], ["life", "Life"]
];

const MOTIFS = [
  ["wings", "Wings"], ["crowns", "Crowns"], ["chains", "Chains"], ["ravens", "Ravens"], ["serpents", "Serpents"],
  ["wolves", "Wolves"], ["masks", "Masks"], ["blades", "Blades"], ["flames", "Flames"], ["moons", "Moons"],
  ["stars", "Stars"], ["runes", "Runes"], ["feathers", "Feathers"], ["bones", "Bones"]
];

const UNDER_PRESSURE = [
  ["calm", "Calm"], ["commanding", "Commanding"], ["reckless", "Reckless"], ["violent", "Violent"],
  ["withdrawn", "Withdrawn"], ["sarcastic", "Sarcastic"], ["calculating", "Calculating"], ["protective", "Protective"],
  ["panicked", "Panicked"], ["self-sacrificing", "Self-Sacrificing"]
];

const WHEN_HURT = [
  ["isolates", "Isolates"], ["jokes", "Jokes"], ["becomes-cold", "Becomes Cold"], ["lashes-out", "Lashes Out"],
  ["seeks-comfort", "Seeks Comfort"], ["pretends-fine", "Pretends Nothing Is Wrong"], ["focuses-work", "Focuses on Work"],
  ["seeks-revenge", "Seeks Revenge"], ["blames-self", "Blames Themself"]
];

const AFFECTION = [
  ["words", "Words"], ["gifts", "Gifts"], ["protection", "Protection"], ["physical-touch", "Physical Touch"],
  ["acts-service", "Acts of Service"], ["loyalty", "Loyalty"], ["teasing", "Teasing"], ["shared-silence", "Shared Silence"],
  ["sacrifice", "Sacrifice"], ["quality-time", "Quality Time"]
];

const MOTIVATIONS = [
  ["revenge", "Revenge"], ["redemption", "Redemption"], ["power", "Power"], ["freedom", "Freedom"],
  ["knowledge", "Knowledge"], ["wealth", "Wealth"], ["recognition", "Recognition"], ["love", "Love"],
  ["protection", "Protection"], ["justice", "Justice"], ["survival", "Survival"], ["restoration", "Restoration"],
  ["discovery", "Discovery"], ["returning-home", "Returning Home"], ["breaking-curse", "Breaking a Curse"],
  ["fulfilling-prophecy", "Fulfilling a Prophecy"]
];

const CHARACTER_METERS = [
  ["intellect", "Intellect"], ["emotionalControl", "Emotional Control"], ["empathy", "Empathy"],
  ["trustInOthers", "Trust in Others"], ["selfWorth", "Self-Worth"], ["capacityForViolence", "Capacity for Violence"],
  ["corruption", "Corruption"], ["hope", "Hope"]
];

const DEFAULT_PROFILE = Object.freeze({
  version: 2,
  identity: {
    pronouns: "",
    aliasTitle: "",
    age: "",
    ancestry: "",
    homeland: "",
    calling: "",
    affiliation: "",
    faithPatron: "",
    symbolCrest: "",
    voiceAccent: "",
    signatureColors: ""
  },
  manifesto: { mission: "", why: "", obstacle: "", approach: "" },
  personality: [],
  archetypes: [],
  archetypeOther: "",
  relationships: [newRelationship(), newRelationship(), newRelationship()],
  values: Object.fromEntries(VALUES.map(([key]) => [key, 3])),
  moral: { will: [], willNot: [], neverCross: "", mightCross: "" },
  fears: { selected: [], greatestFear: "", emotionalWeakness: "" },
  past: {
    experiences: [],
    definingEvent: "",
    greatestRegret: "",
    lieTheyBelieve: "",
    truthTheyNeed: "",
    refuseToAdmit: ""
  },
  favoredTimes: [],
  elements: [],
  motifs: [],
  behavior: { underPressure: [], whenHurt: [], affection: [] },
  motivations: [],
  currentObjective: "",
  secretDesire: "",
  meters: Object.fromEntries(CHARACTER_METERS.map(([key]) => [key, 3])),
  customMeters: []
});

function newRelationship() {
  return { id: foundry?.utils?.randomID?.() ?? crypto.randomUUID(), name: "", roles: [], bonds: [] };
}

function newCustomMeter() {
  return { id: foundry.utils.randomID(), label: "New Track", value: 0, max: 5 };
}

const { ApplicationV2 } = foundry.applications.api;

class CharacterProfileApplication extends ApplicationV2 {
  static DEFAULT_OPTIONS = {
    id: "character-profile-{id}",
    classes: ["cm-character-profile-app"],
    position: { width: 1180, height: 850 },
    window: {
      frame: true,
      positioned: true,
      resizable: true,
      minimizable: true,
      icon: "fa-solid fa-address-card",
      title: "Character Profile"
    }
  };

  constructor(actor) {
    super({
      id: `character-profile-${actor.id}`,
      uniqueId: actor.id,
      window: { title: `${actor.name} · Character Profile` }
    });
    this.actor = actor;
    this.profile = getProfileData(actor);
    this.saveTimer = null;
    this.saveRevision = 0;
    this.saveQueue = Promise.resolve();
  }

  async _renderHTML() {
    this.profile = getProfileData(this.actor);
    return renderProfile(this.actor, this.profile, this.actor.isOwner);
  }

  _replaceHTML(result, content) {
    content.innerHTML = result;
  }

  async _onRender(context, options) {
    await super._onRender(context, options);
    this.#activateListeners();
  }

  async _onClose(options) {
    clearTimeout(this.saveTimer);
    await this.saveQueue.catch(() => undefined);
    openApps.delete(this.actor.id);
    await super._onClose(options);
  }

  #activateListeners() {
    const root = this.element;
    const editable = this.actor.isOwner;
    if (!editable) return;

    root.querySelectorAll("[data-path]").forEach(input => {
      const eventName = input.matches("textarea, input[type='text'], input[type='number'], input[type='range']") ? "input" : "change";
      input.addEventListener(eventName, event => this.#onFieldInput(event));
      if (eventName !== "change") input.addEventListener("change", event => this.#onFieldInput(event));
    });

    root.querySelectorAll("input.cm-choice-input[type='checkbox'][data-array]").forEach(checkbox => {
      checkbox.addEventListener("change", event => this.#onArrayCheckbox(event));
    });

    root.querySelectorAll("[data-action='set-meter']").forEach(button => {
      button.addEventListener("click", event => this.#setMeter(event));
    });

    root.querySelectorAll("[data-action='add-relationship']").forEach(button => {
      button.addEventListener("click", () => {
        this.profile.relationships.push(newRelationship());
        this.#saveNowAndRender();
      });
    });

    root.querySelectorAll("[data-action='remove-relationship']").forEach(button => {
      button.addEventListener("click", event => {
        const index = Number(event.currentTarget.dataset.index);
        if (Number.isInteger(index)) this.profile.relationships.splice(index, 1);
        if (!this.profile.relationships.length) this.profile.relationships.push(newRelationship());
        this.#saveNowAndRender();
      });
    });

    root.querySelectorAll("[data-action='add-custom-meter']").forEach(button => {
      button.addEventListener("click", () => {
        this.profile.customMeters.push(newCustomMeter());
        this.#saveNowAndRender();
      });
    });

    root.querySelectorAll("[data-action='remove-custom-meter']").forEach(button => {
      button.addEventListener("click", event => {
        const index = Number(event.currentTarget.dataset.index);
        if (Number.isInteger(index)) this.profile.customMeters.splice(index, 1);
        this.#saveNowAndRender();
      });
    });
  }

  #onFieldInput(event) {
    const input = event.currentTarget;
    const path = input.dataset.path;
    if (!path) return;

    let value = input.value;
    if (input.dataset.number === "true") value = Number(value);
    foundry.utils.setProperty(this.profile, path, value);

    if (input.type === "range") this.#refreshMeterVisual(input, value);

    if (/^customMeters\.\d+\.max$/.test(path) && event.type === "change") {
      const index = Number(path.split(".")[1]);
      const meter = this.profile.customMeters[index];
      if (meter) meter.value = clampNumber(meter.value, 0, clampNumber(meter.max, 1, 20, 5), 0);
      this.#saveNowAndRender();
      return;
    }

    this.#scheduleSave();
  }

  #onArrayCheckbox(event) {
    const checkbox = event.currentTarget;
    const path = checkbox.dataset.array;
    const value = checkbox.value;
    if (!path || value == null) return;

    const current = foundry.utils.getProperty(this.profile, path);
    const next = new Set(Array.isArray(current) ? current.map(String) : []);

    if (checkbox.checked) next.add(String(value));
    else next.delete(String(value));

    foundry.utils.setProperty(this.profile, path, [...next]);

    // Checkbox changes are batched briefly, then saved as one complete profile
    // snapshot. This preserves every checked option instead of treating the
    // group like a radio selection.
    this.#scheduleSave(220);
  }

  #setMeter(event) {
    event.preventDefault();
    const button = event.currentTarget;
    const path = button.dataset.path;
    const value = Number(button.dataset.value);
    if (!path || Number.isNaN(value)) return;
    foundry.utils.setProperty(this.profile, path, value);

    const row = button.closest("[data-meter-row]");
    const range = row?.querySelector(`input[type='range'][data-path="${cssEscape(path)}"]`);
    if (range) range.value = String(value);
    this.#refreshMeterVisual(range ?? button, value);
    this.#scheduleSave(120);
  }

  #refreshMeterVisual(source, value) {
    const row = source.closest("[data-meter-row]");
    if (!row) return;
    const max = Number(row.dataset.max ?? 5);
    const output = row.querySelector("[data-meter-output]");
    if (output) output.textContent = String(value);
    row.querySelectorAll("[data-action='set-meter']").forEach(button => {
      button.classList.toggle("filled", Number(button.dataset.value) <= Number(value));
    });
    row.style.setProperty("--cm-fill", `${Math.max(0, Math.min(100, (Number(value) / max) * 100))}%`);
  }

  #scheduleSave(delay = 320) {
    clearTimeout(this.saveTimer);
    const revision = ++this.saveRevision;
    setSaveState(this.element, "saving");
    this.saveTimer = setTimeout(() => {
      this.#enqueueSave(revision, false);
    }, delay);
  }

  #enqueueSave(revision, renderAfterSave) {
    const snapshot = foundry.utils.deepClone(this.profile);

    this.saveQueue = this.saveQueue
      .catch(() => undefined)
      .then(async () => {
        const normalized = await setProfileData(this.actor, snapshot);

        // A slower, older save must never replace newer local selections.
        if (revision === this.saveRevision) {
          this.profile = normalized;
          setSaveState(this.element, "saved");
          if (renderAfterSave) await this.render(false);
        }
      })
      .catch(error => {
        console.error(`${MODULE_ID} | Failed to save character profile`, error);
        if (revision === this.saveRevision) setSaveState(this.element, "error");
        ui.notifications.error("Character Profile could not be saved.");
      });

    return this.saveQueue;
  }

  async #saveNowAndRender() {
    clearTimeout(this.saveTimer);
    const revision = ++this.saveRevision;
    setSaveState(this.element, "saving");
    await this.#enqueueSave(revision, true);
  }
}

Hooks.once("init", () => {
  const module = game.modules.get(MODULE_ID);
  if (module) {
    module.api = {
      open: openProfile,
      getData: getProfileData,
      setData: setProfileData
    };
  }
});

Hooks.on("renderActorSheetV2", (app, element) => mountLauncher(app, element));
Hooks.on("renderActorSheet", (app, html) => mountLauncher(app, html));

function openProfile(actorOrUuid) {
  let actor = actorOrUuid;
  if (typeof actorOrUuid === "string") actor = fromUuidSync(actorOrUuid);
  actor ??= canvas.tokens.controlled[0]?.actor ?? game.user.character;

  if (!isSupportedActor(actor)) {
    ui.notifications.warn("Select a D&D 5e player character first.");
    return null;
  }

  let app = openApps.get(actor.id);
  if (!app) {
    app = new CharacterProfileApplication(actor);
    openApps.set(actor.id, app);
  }
  void app.render(true).then(() => app.bringToFront());
  return app;
}

function mountLauncher(app, renderedElement) {
  const actor = app.actor ?? app.document;
  if (!isSupportedActor(actor)) return;

  const root = normalizeElement(renderedElement);
  cleanupLegacyUI(root);

  const header = app.window?.header
    ?? root?.closest(".application")?.querySelector(".window-header")
    ?? root?.closest(".window-app")?.querySelector(".window-header")
    ?? normalizeElement(app.element)?.querySelector?.(".window-header");

  if (header && !header.querySelector("[data-cm-open-profile]")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "header-control cm-profile-header-button";
    button.dataset.cmOpenProfile = "true";
    button.dataset.tooltip = "Open Character Profile";
    button.setAttribute("aria-label", "Open Character Profile");
    button.innerHTML = '<i class="fa-solid fa-address-card" aria-hidden="true"></i>';
    const close = header.querySelector("button[data-action='close'], .close");
    header.insertBefore(button, close ?? null);
    button.addEventListener("click", event => {
      event.preventDefault();
      event.stopPropagation();
      openProfile(actor);
    });
    return;
  }

  if (root && !root.querySelector("[data-cm-open-profile-fallback]")) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cm-profile-fallback-button";
    button.dataset.cmOpenProfileFallback = "true";
    button.dataset.tooltip = "Open Character Profile";
    button.setAttribute("aria-label", "Open Character Profile");
    button.innerHTML = '<i class="fa-solid fa-address-card"></i>';
    root.append(button);
    button.addEventListener("click", event => {
      event.preventDefault();
      openProfile(actor);
    });
  }
}

function cleanupLegacyUI(root) {
  if (!root) return;
  root.querySelectorAll("[data-tab='character-manifesto'], .cm-manifesto-panel, .cm-sheet-drawer").forEach(node => node.remove());
}

function isSupportedActor(actor) {
  return game.system.id === "dnd5e" && actor?.documentName === "Actor" && actor.type === "character";
}

function normalizeElement(value) {
  if (value instanceof HTMLElement) return value;
  if (value?.[0] instanceof HTMLElement) return value[0];
  return null;
}

function getProfileData(actor) {
  const stored = actor.getFlag(MODULE_ID, PROFILE_FLAG);
  const legacy = actor.getFlag(MODULE_ID, LEGACY_FLAG);
  const base = foundry.utils.deepClone(DEFAULT_PROFILE);
  const merged = stored
    ? foundry.utils.mergeObject(base, stored, { inplace: false, insertKeys: true, overwrite: true, recursive: true })
    : migrateLegacy(base, legacy);
  return normalizeProfile(merged);
}

function migrateLegacy(profile, legacy) {
  if (!legacy || typeof legacy !== "object") return profile;
  profile.identity.pronouns = String(legacy.pronouns ?? "");
  profile.manifesto.mission = String(legacy.manifesto ?? "");
  profile.manifesto.why = String(legacy.why ?? "");
  profile.manifesto.obstacle = String(legacy.obstacle ?? "");
  profile.manifesto.approach = String(legacy.approach ?? "");
  profile.customMeters = Array.isArray(legacy.bars) ? legacy.bars.map(normalizeCustomMeter) : [];
  return profile;
}

function normalizeProfile(profile) {
  profile.version = 2;
  profile.identity ??= foundry.utils.deepClone(DEFAULT_PROFILE.identity);
  profile.manifesto ??= foundry.utils.deepClone(DEFAULT_PROFILE.manifesto);
  profile.personality = normalizeStringArray(profile.personality);
  profile.archetypes = normalizeStringArray(profile.archetypes);
  profile.relationships = Array.isArray(profile.relationships) && profile.relationships.length
    ? profile.relationships.map(normalizeRelationship)
    : [newRelationship(), newRelationship(), newRelationship()];
  profile.values = normalizeNumberMap(profile.values, VALUES, 0, 5, 3);
  profile.moral ??= foundry.utils.deepClone(DEFAULT_PROFILE.moral);
  profile.moral.will = normalizeStringArray(profile.moral.will);
  profile.moral.willNot = normalizeStringArray(profile.moral.willNot);
  profile.fears ??= foundry.utils.deepClone(DEFAULT_PROFILE.fears);
  profile.fears.selected = normalizeStringArray(profile.fears.selected);
  profile.past ??= foundry.utils.deepClone(DEFAULT_PROFILE.past);
  profile.past.experiences = normalizeStringArray(profile.past.experiences);
  profile.favoredTimes = normalizeStringArray(profile.favoredTimes);
  profile.elements = normalizeStringArray(profile.elements);
  profile.motifs = normalizeStringArray(profile.motifs);
  profile.behavior ??= foundry.utils.deepClone(DEFAULT_PROFILE.behavior);
  profile.behavior.underPressure = normalizeStringArray(profile.behavior.underPressure);
  profile.behavior.whenHurt = normalizeStringArray(profile.behavior.whenHurt);
  profile.behavior.affection = normalizeStringArray(profile.behavior.affection);
  profile.motivations = normalizeStringArray(profile.motivations);
  profile.meters = normalizeNumberMap(profile.meters, CHARACTER_METERS, 0, 5, 3);
  profile.customMeters = Array.isArray(profile.customMeters) ? profile.customMeters.map(normalizeCustomMeter) : [];
  return profile;
}

function normalizeRelationship(value) {
  return {
    id: String(value?.id || foundry.utils.randomID()),
    name: String(value?.name ?? ""),
    roles: normalizeStringArray(value?.roles),
    bonds: normalizeStringArray(value?.bonds)
  };
}

function normalizeCustomMeter(value) {
  const max = clampNumber(value?.max, 1, 20, 5);
  return {
    id: String(value?.id || foundry.utils.randomID()),
    label: String(value?.label || "Track"),
    value: clampNumber(value?.value, 0, max, 0),
    max
  };
}

function normalizeStringArray(value) {
  return Array.isArray(value) ? [...new Set(value.map(String))] : [];
}

function normalizeNumberMap(value, definitions, min, max, fallback) {
  const result = {};
  for (const [key] of definitions) result[key] = clampNumber(value?.[key], min, max, fallback);
  return result;
}

async function setProfileData(actor, data) {
  const normalized = normalizeProfile(foundry.utils.deepClone(data));
  await actor.update({ [`flags.${MODULE_ID}.${PROFILE_FLAG}`]: normalized }, { render: false });
  return normalized;
}

function renderProfile(actor, data, editable) {
  const disabled = editable ? "" : "disabled";
  const readonly = editable ? "" : "readonly";
  return `
    <form class="cm-profile" autocomplete="off">
      <div class="cm-profile-toolbar">
        <div>
          <span class="cm-eyebrow">D&amp;D Character Profile</span>
          <h1>${escapeHTML(actor.name)}</h1>
        </div>
        <span class="cm-save-state saved" data-save-state><i class="fa-solid fa-check"></i> Saved</span>
      </div>

      ${editable ? "" : '<div class="cm-readonly-note"><i class="fa-solid fa-lock"></i> You can view this profile, but only an owner of the character may edit it.</div>'}

      <div class="cm-profile-grid">
        <main class="cm-left-column">
          ${renderIdentitySection(actor, data, readonly)}
          ${renderManifestoSection(data, readonly)}
          ${renderChoiceSection("Personality", "Circle or highlight all that apply", "personality", PERSONALITY, data.personality, disabled, "wide")}
          ${renderArchetypeSection(data, disabled, readonly)}
          ${renderRelationshipsSection(data, editable)}
          ${renderMeterSection("Values", "Mark the meter to indicate the importance of each value", "values", VALUES, data.values, editable, "two-column")}
          ${renderMoralSection(data, disabled, readonly)}
          ${renderFearsSection(data, disabled, readonly)}
          ${renderPastSection(data, disabled, readonly)}
        </main>

        <aside class="cm-right-column">
          ${renderPortrait(actor)}
          ${renderIdentityExtras(data, readonly)}
          ${renderChoiceSection("Favored Time of Day", "Check or fill all that apply", "favoredTimes", TIMES, data.favoredTimes, disabled)}
          ${renderChoiceSection("Associated Elements", "Check or fill all that apply", "elements", ELEMENTS, data.elements, disabled)}
          ${renderChoiceSection("Visual Motifs", "Check or fill all that apply", "motifs", MOTIFS, data.motifs, disabled)}
          ${renderBehaviorSection(data, disabled)}
          ${renderMotivationsSection(data, disabled, readonly)}
          ${renderMeterSection("Character Meters", "Fill the meters", "meters", CHARACTER_METERS, data.meters, editable)}
          ${renderCustomMeters(data, editable)}
        </aside>
      </div>
    </form>`;
}

function renderIdentitySection(actor, data, readonly) {
  const fields = [
    ["identity.pronouns", "Pronouns"], ["identity.aliasTitle", "Alias / Title"], ["identity.age", "Age"],
    ["identity.ancestry", "Ancestry"], ["identity.homeland", "Homeland"], ["identity.calling", "Calling"],
    ["identity.affiliation", "Affiliation"], ["identity.faithPatron", "Faith / Patron"]
  ];
  return `
    <section class="cm-section cm-identity-section">
      <header><h2>Character Identity</h2></header>
      <div class="cm-lined-fields">
        <label><span>Name</span><input type="text" value="${escapeAttr(actor.name)}" readonly></label>
        ${fields.map(([path, label]) => renderLineInput(path, label, foundry.utils.getProperty(data, path), readonly)).join("")}
      </div>
    </section>`;
}

function renderManifestoSection(data, readonly) {
  return `
    <section class="cm-section">
      <header><h2>Character Manifesto</h2><small>The emotional engine beneath the character.</small></header>
      <div class="cm-question-grid">
        ${renderTextArea("manifesto.mission", "Mission", "What is your character's mission in life?", data.manifesto.mission, readonly)}
        ${renderTextArea("manifesto.why", "Why?", "Why do they want it?", data.manifesto.why, readonly)}
        ${renderTextArea("manifesto.obstacle", "Obstacle", "What stands in the way?", data.manifesto.obstacle, readonly)}
        ${renderTextArea("manifesto.approach", "Approach", "How will they try to overcome it?", data.manifesto.approach, readonly)}
      </div>
    </section>`;
}

function renderArchetypeSection(data, disabled, readonly) {
  return `
    <section class="cm-section">
      <header><h2>Character Archetype</h2><small>Circle or highlight all that apply</small></header>
      ${renderChoices("archetypes", ARCHETYPES, data.archetypes, disabled, "cm-choice-grid cm-choice-grid-wide")}
      ${renderLineInput("archetypeOther", "Other", data.archetypeOther, readonly)}
    </section>`;
}

function renderRelationshipsSection(data, editable) {
  const disabled = editable ? "" : "disabled";
  const readonly = editable ? "" : "readonly";
  return `
    <section class="cm-section cm-relationships-section">
      <header class="cm-section-header-actions">
        <div><h2>Relationships</h2><small>Mark every bond that applies to each person.</small></div>
        <button type="button" class="cm-action-button" data-action="add-relationship" ${disabled}><i class="fa-solid fa-plus"></i> Add Person</button>
      </header>
      <div class="cm-relationship-grid">
        ${data.relationships.map((relationship, index) => `
          <article class="cm-relationship-card">
            <div class="cm-relationship-title">
              <input type="text" data-path="relationships.${index}.name" value="${escapeAttr(relationship.name)}" placeholder="Person ${index + 1}" ${readonly}>
              <button type="button" class="cm-icon-button" data-action="remove-relationship" data-index="${index}" ${disabled} aria-label="Remove relationship"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="cm-subheading">Relationship Type</div>
            ${renderChoices(`relationships.${index}.roles`, RELATIONSHIP_ROLES, relationship.roles, disabled, "cm-choice-grid cm-choice-grid-compact")}
            <div class="cm-subheading">Bond</div>
            ${renderChoices(`relationships.${index}.bonds`, RELATIONSHIP_BONDS, relationship.bonds, disabled, "cm-choice-grid cm-choice-grid-bonds")}
          </article>`).join("")}
      </div>
    </section>`;
}

function renderMoralSection(data, disabled, readonly) {
  return `
    <section class="cm-section">
      <header><h2>Moral Boundaries</h2><small>Circle or highlight all that apply</small></header>
      <div class="cm-subheading">I Will</div>
      ${renderChoices("moral.will", WILL, data.moral.will, disabled, "cm-choice-grid cm-choice-grid-wide")}
      <div class="cm-subheading">I Will Not</div>
      ${renderChoices("moral.willNot", WILL_NOT, data.moral.willNot, disabled, "cm-choice-grid cm-choice-grid-wide")}
      <div class="cm-lined-fields cm-margin-top">
        ${renderLineInput("moral.neverCross", "Line They Would Never Cross", data.moral.neverCross, readonly)}
        ${renderLineInput("moral.mightCross", "What Might Make Them Cross It", data.moral.mightCross, readonly)}
      </div>
    </section>`;
}

function renderFearsSection(data, disabled, readonly) {
  return `
    <section class="cm-section">
      <header><h2>Fears &amp; Vulnerabilities</h2><small>Circle or highlight all that apply</small></header>
      ${renderChoices("fears.selected", FEARS, data.fears.selected, disabled, "cm-choice-grid cm-choice-grid-wide")}
      <div class="cm-lined-fields cm-margin-top">
        ${renderLineInput("fears.greatestFear", "Greatest Fear", data.fears.greatestFear, readonly)}
        ${renderLineInput("fears.emotionalWeakness", "Emotional Weakness", data.fears.emotionalWeakness, readonly)}
      </div>
    </section>`;
}

function renderPastSection(data, disabled, readonly) {
  return `
    <section class="cm-section">
      <header><h2>Past &amp; Inner Conflict</h2></header>
      <div class="cm-subheading">Defining Experiences</div>
      ${renderChoices("past.experiences", EXPERIENCES, data.past.experiences, disabled, "cm-choice-grid cm-choice-grid-wide")}
      <div class="cm-lined-fields cm-margin-top">
        ${renderLineInput("past.definingEvent", "Defining Event", data.past.definingEvent, readonly)}
        ${renderLineInput("past.greatestRegret", "Greatest Regret", data.past.greatestRegret, readonly)}
        ${renderLineInput("past.lieTheyBelieve", "The Lie They Believe", data.past.lieTheyBelieve, readonly)}
        ${renderLineInput("past.truthTheyNeed", "The Truth They Need", data.past.truthTheyNeed, readonly)}
        ${renderLineInput("past.refuseToAdmit", "What They Refuse to Admit", data.past.refuseToAdmit, readonly)}
      </div>
    </section>`;
}

function renderPortrait(actor) {
  return `
    <section class="cm-portrait-card">
      <img src="${escapeAttr(actor.img)}" alt="Portrait of ${escapeAttr(actor.name)}">
    </section>`;
}

function renderIdentityExtras(data, readonly) {
  return `
    <section class="cm-section">
      <div class="cm-lined-fields">
        ${renderLineInput("identity.symbolCrest", "Symbol / Crest", data.identity.symbolCrest, readonly)}
        ${renderLineInput("identity.voiceAccent", "Voice / Accent", data.identity.voiceAccent, readonly)}
        ${renderLineInput("identity.signatureColors", "Signature Colors", data.identity.signatureColors, readonly)}
      </div>
    </section>`;
}

function renderBehaviorSection(data, disabled) {
  return `
    <section class="cm-section">
      <header><h2>Behavior</h2></header>
      <div class="cm-subheading">Under Pressure</div>
      ${renderChoices("behavior.underPressure", UNDER_PRESSURE, data.behavior.underPressure, disabled, "cm-choice-grid cm-choice-grid-compact")}
      <div class="cm-subheading">When Hurt</div>
      ${renderChoices("behavior.whenHurt", WHEN_HURT, data.behavior.whenHurt, disabled, "cm-choice-grid cm-choice-grid-compact")}
      <div class="cm-subheading">Shows Affection Through</div>
      ${renderChoices("behavior.affection", AFFECTION, data.behavior.affection, disabled, "cm-choice-grid cm-choice-grid-compact")}
    </section>`;
}

function renderMotivationsSection(data, disabled, readonly) {
  return `
    <section class="cm-section">
      <header><h2>Motivations</h2><small>Check or fill all that apply</small></header>
      ${renderChoices("motivations", MOTIVATIONS, data.motivations, disabled, "cm-choice-grid cm-choice-grid-compact")}
      <div class="cm-lined-fields cm-margin-top">
        ${renderLineInput("currentObjective", "Current Objective", data.currentObjective, readonly)}
        ${renderLineInput("secretDesire", "Secret Desire", data.secretDesire, readonly)}
      </div>
    </section>`;
}

function renderChoiceSection(title, hint, path, options, selected, disabled, extraClass = "") {
  return `
    <section class="cm-section ${extraClass}">
      <header><h2>${escapeHTML(title)}</h2><small>${escapeHTML(hint)}</small></header>
      ${renderChoices(path, options, selected, disabled, `cm-choice-grid ${extraClass === "wide" ? "cm-choice-grid-wide" : "cm-choice-grid-compact"}`)}
    </section>`;
}

function renderMeterSection(title, hint, basePath, definitions, values, editable, extraClass = "") {
  return `
    <section class="cm-section ${extraClass}">
      <header><h2>${escapeHTML(title)}</h2><small>${escapeHTML(hint)}</small></header>
      <div class="cm-meter-list ${extraClass === "two-column" ? "cm-meter-list-two-column" : ""}">
        ${definitions.map(([key, label]) => renderMeterRow(`${basePath}.${key}`, label, values[key], 5, editable)).join("")}
      </div>
    </section>`;
}

function renderCustomMeters(data, editable) {
  const disabled = editable ? "" : "disabled";
  const readonly = editable ? "" : "readonly";
  return `
    <section class="cm-section">
      <header class="cm-section-header-actions">
        <div><h2>Custom Tracks</h2><small>Optional campaign or story meters.</small></div>
        <button type="button" class="cm-action-button" data-action="add-custom-meter" ${disabled}><i class="fa-solid fa-plus"></i> Add Track</button>
      </header>
      <div class="cm-custom-meter-list">
        ${data.customMeters.length ? data.customMeters.map((meter, index) => `
          <article class="cm-custom-meter-card">
            <div class="cm-custom-meter-head">
              <input type="text" data-path="customMeters.${index}.label" value="${escapeAttr(meter.label)}" ${readonly}>
              <label class="cm-max-field">Max <input type="number" data-path="customMeters.${index}.max" data-number="true" min="1" max="20" value="${meter.max}" ${disabled}></label>
              <button type="button" class="cm-icon-button" data-action="remove-custom-meter" data-index="${index}" ${disabled}><i class="fa-solid fa-trash"></i></button>
            </div>
            ${renderMeterRow(`customMeters.${index}.value`, meter.label, meter.value, meter.max, editable)}
          </article>`).join("") : '<p class="cm-empty-state">No custom tracks yet.</p>'}
      </div>
    </section>`;
}

function renderMeterRow(path, label, value, max, editable) {
  const disabled = editable ? "" : "disabled";
  const safeValue = clampNumber(value, 0, max, 0);
  const fill = max ? Math.round((safeValue / max) * 100) : 0;
  return `
    <div class="cm-meter-row" data-meter-row data-max="${max}" style="--cm-fill:${fill}%">
      <div class="cm-meter-label-line"><span>${escapeHTML(label)}</span><strong><span data-meter-output>${safeValue}</span> / ${max}</strong></div>
      <input type="range" data-path="${escapeAttr(path)}" data-number="true" min="0" max="${max}" step="1" value="${safeValue}" ${disabled}>
      <div class="cm-meter-pips">
        ${Array.from({ length: max + 1 }, (_, current) => `
          <button type="button" data-action="set-meter" data-path="${escapeAttr(path)}" data-value="${current}" class="${current <= safeValue ? "filled" : ""}" ${disabled} aria-label="Set ${escapeAttr(label)} to ${current}"><span>${current}</span></button>`).join("")}
      </div>
    </div>`;
}

function renderChoices(path, options, selected, disabled, className) {
  const chosen = new Set((selected ?? []).map(String));
  return `
    <div class="${className}" role="group">
      ${options.map(([value, label]) => {
        const isSelected = chosen.has(String(value));
        return `
          <label class="cm-check-option ${isSelected ? "selected" : ""}">
            <input type="checkbox"
                   class="cm-choice-input"
                   data-array="${escapeAttr(path)}"
                   value="${escapeAttr(value)}"
                   ${isSelected ? "checked" : ""}
                   ${disabled}>
            <span class="cm-choice-box" aria-hidden="true"></span>
            <span class="cm-choice-label">${escapeHTML(label)}</span>
          </label>`;
      }).join("")}
    </div>`;
}

function renderLineInput(path, label, value, readonly) {
  return `
    <label class="cm-line-field">
      <span>${escapeHTML(label)}:</span>
      <input type="text" data-path="${escapeAttr(path)}" value="${escapeAttr(value ?? "")}" ${readonly}>
    </label>`;
}

function renderTextArea(path, label, hint, value, readonly) {
  return `
    <label class="cm-textarea-field">
      <span>${escapeHTML(label)}</span>
      <small>${escapeHTML(hint)}</small>
      <textarea data-path="${escapeAttr(path)}" rows="4" ${readonly}>${escapeHTML(value ?? "")}</textarea>
    </label>`;
}

function setSaveState(root, state) {
  const target = root?.querySelector?.("[data-save-state]");
  if (!target) return;
  target.className = `cm-save-state ${state}`;
  if (state === "saving") target.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Saving';
  else if (state === "saved") target.innerHTML = '<i class="fa-solid fa-check"></i> Saved';
  else target.innerHTML = '<i class="fa-solid fa-triangle-exclamation"></i> Save failed';
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  return Number.isFinite(number) ? Math.max(min, Math.min(max, Math.round(number))) : fallback;
}

function escapeHTML(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHTML(value).replaceAll("`", "&#096;");
}

function cssEscape(value) {
  return globalThis.CSS?.escape ? CSS.escape(String(value)) : String(value).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
}
