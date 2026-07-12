const MODULE_ID = "character-manifesto";
const FLAG_KEY = "manifesto";
const TAB_ID = "character-manifesto";
const FALLBACK_CLASS = "cm-sheet-drawer";

const DEFAULT_DATA = Object.freeze({
  version: 1,
  pronouns: "",
  manifesto: "",
  why: "",
  obstacle: "",
  approach: "",
  bars: [
    {
      id: "motivation",
      label: "Motivation",
      value: 3,
      max: 5
    }
  ]
});

const mountedRoots = new WeakSet();

Hooks.once("init", () => {
  const module = game.modules.get(MODULE_ID);
  if (module) {
    module.api = {
      open: openForActor,
      getData: getManifestoData,
      setData: setManifestoData,
      setBar: setBarValue
    };
  }
});

Hooks.on("renderActorSheetV2", (app, element) => mountOnSheet(app, element));
// Kept as a compatibility fallback for third-party sheets which still emit the legacy hook.
Hooks.on("renderActorSheet", (app, html) => mountOnSheet(app, html));

async function mountOnSheet(app, renderedElement) {
  const actor = app.actor ?? app.document;
  if (!isSupportedActor(actor)) return;

  const root = normalizeElement(renderedElement);
  if (!root || mountedRoots.has(root) || root.dataset.cmMounted === "true") return;
  mountedRoots.add(root);
  root.dataset.cmMounted = "true";

  const data = getManifestoData(actor);
  const tab = findPrimaryTabStructure(root);

  if (tab) {
    injectTab(app, root, actor, data, tab);
  } else {
    injectHeaderButton(root, actor, data);
  }
}

function isSupportedActor(actor) {
  return game.system.id === "dnd5e" && actor?.documentName === "Actor" && actor.type === "character";
}

function normalizeElement(element) {
  if (element instanceof HTMLElement) return element;
  if (element?.[0] instanceof HTMLElement) return element[0];
  return null;
}

function getManifestoData(actor) {
  const stored = actor.getFlag(MODULE_ID, FLAG_KEY) ?? {};
  const data = foundry.utils.mergeObject(foundry.utils.deepClone(DEFAULT_DATA), stored, {
    inplace: false,
    insertKeys: true,
    insertValues: true,
    overwrite: true
  });

  data.bars = Array.isArray(data.bars) && data.bars.length
    ? data.bars.map(normalizeBar)
    : foundry.utils.deepClone(DEFAULT_DATA.bars);

  return data;
}

function normalizeBar(bar, index = 0) {
  const max = clampNumber(bar?.max, 1, 20, 5);
  return {
    id: String(bar?.id || foundry.utils.randomID()),
    label: String(bar?.label || `${game.i18n.localize("CM.NewTrack")} ${index + 1}`),
    value: clampNumber(bar?.value, 0, max, 0),
    max
  };
}

async function setManifestoData(actor, data) {
  const normalized = foundry.utils.deepClone(data);
  normalized.bars = (normalized.bars ?? []).map(normalizeBar);
  await actor.update({ [`flags.${MODULE_ID}.${FLAG_KEY}`]: normalized }, { render: false });
  return normalized;
}

async function setBarValue(actor, barId, value) {
  const data = getManifestoData(actor);
  const bar = data.bars.find(entry => entry.id === barId);
  if (!bar) throw new Error(`Unknown Character Manifesto bar: ${barId}`);
  bar.value = clampNumber(value, 0, bar.max, bar.value);
  return setManifestoData(actor, data);
}

function findPrimaryTabStructure(root) {
  const candidates = [...root.querySelectorAll("nav, .tabs, [role='tablist']")]
    .map(nav => {
      const buttons = [...nav.querySelectorAll(":scope > [data-tab], :scope > * > [data-tab]")];
      const values = buttons.map(button => button.dataset.tab);
      let score = buttons.length;
      for (const expected of ["inventory", "features", "spells", "biography", "attributes"]) {
        if (values.includes(expected)) score += 5;
      }
      return { nav, buttons, score };
    })
    .filter(candidate => candidate.buttons.length >= 2)
    .sort((a, b) => b.score - a.score);

  for (const candidate of candidates) {
    const exampleButton = candidate.buttons[0];
    const group = exampleButton.dataset.group || candidate.nav.dataset.group || "primary";
    const knownTab = exampleButton.dataset.tab;
    const panels = [...root.querySelectorAll(`[data-tab="${cssEscape(knownTab)}"]`)]
      .filter(node => !candidate.nav.contains(node));
    const examplePanel = panels.find(node => node.classList.contains("tab")) ?? panels[0];
    if (!examplePanel?.parentElement) continue;
    return {
      nav: candidate.nav,
      exampleButton,
      panelContainer: examplePanel.parentElement,
      examplePanel,
      group
    };
  }
  return null;
}

function injectTab(app, root, actor, data, structure) {
  if (structure.nav.querySelector(`[data-tab="${TAB_ID}"]`)) return;

  const button = structure.exampleButton.cloneNode(false);
  button.removeAttribute("id");
  button.dataset.tab = TAB_ID;
  button.dataset.group = structure.group;
  button.dataset.tooltip = game.i18n.localize("CM.Title");
  button.setAttribute("aria-label", game.i18n.localize("CM.Title"));
  button.classList.remove("active");
  button.innerHTML = `<i class="fa-solid fa-scroll" aria-hidden="true"></i><span>${escapeHTML(game.i18n.localize("CM.Tab"))}</span>`;
  structure.nav.append(button);

  const panel = document.createElement(structure.examplePanel.tagName || "section");
  panel.className = structure.examplePanel.className;
  panel.classList.add("cm-manifesto-panel");
  panel.classList.remove("active");
  panel.dataset.tab = TAB_ID;
  panel.dataset.group = structure.group;
  panel.hidden = true;
  panel.innerHTML = renderManifesto(actor, data, actor.isOwner);
  structure.panelContainer.append(panel);
  activatePanelListeners(panel, actor, data);

  button.addEventListener("click", event => {
    event.preventDefault();
    event.stopPropagation();
    if (typeof app.changeTab === "function") {
      app.changeTab(TAB_ID, structure.group, {
        event,
        force: true,
        navElement: structure.nav,
        updatePosition: true
      });
      panel.hidden = false;
      panel.classList.add("active");
    } else {
      manuallyActivateTab(structure, button, panel);
    }
  });
}

function manuallyActivateTab(structure, button, panel) {
  for (const navItem of structure.nav.querySelectorAll("[data-tab]")) {
    navItem.classList.toggle("active", navItem === button);
    navItem.setAttribute("aria-selected", String(navItem === button));
  }
  for (const content of structure.panelContainer.querySelectorAll(":scope > [data-tab]")) {
    const active = content === panel;
    content.classList.toggle("active", active);
    content.hidden = !active;
  }
}

function injectHeaderButton(root, actor, data) {
  const header = root.querySelector(".window-header") ?? root.closest(".window-app")?.querySelector(".window-header");
  if (!header || header.querySelector("[data-cm-open]")) return;

  const button = document.createElement("button");
  button.type = "button";
  button.className = "header-control icon fa-solid fa-scroll";
  button.dataset.cmOpen = "true";
  button.dataset.tooltip = game.i18n.localize("CM.Open");
  button.setAttribute("aria-label", game.i18n.localize("CM.Open"));
  header.insertBefore(button, header.querySelector(".close") ?? null);
  button.addEventListener("click", event => {
    event.preventDefault();
    toggleDrawer(root, actor, getManifestoData(actor));
  });
}

function openForActor(actorOrUuid) {
  let actor = actorOrUuid;
  if (typeof actorOrUuid === "string") actor = fromUuidSync(actorOrUuid);
  actor ??= canvas.tokens.controlled[0]?.actor ?? game.user.character;
  if (!isSupportedActor(actor)) {
    ui.notifications.warn("Select a D&D 5e character or pass a Character Actor to the API.");
    return;
  }
  const sheetRoot = normalizeElement(actor.sheet?.element) ?? actor.sheet?.element;
  if (sheetRoot instanceof HTMLElement) {
    toggleDrawer(sheetRoot, actor, getManifestoData(actor), true);
  } else {
    actor.sheet.render(true);
    ui.notifications.info("The Character Manifesto will be available from the character sheet.");
  }
}

function toggleDrawer(root, actor, data, forceOpen = false) {
  let drawer = root.querySelector(`.${FALLBACK_CLASS}`);
  if (drawer && !forceOpen) {
    drawer.remove();
    return;
  }
  drawer?.remove();

  drawer = document.createElement("section");
  drawer.className = FALLBACK_CLASS;
  drawer.innerHTML = `
    <div class="cm-drawer-backdrop" data-cm-close></div>
    <div class="cm-drawer-card" role="dialog" aria-modal="true" aria-label="${escapeHTML(game.i18n.localize("CM.Title"))}">
      <button type="button" class="cm-drawer-close" data-cm-close aria-label="Close"><i class="fa-solid fa-xmark"></i></button>
      ${renderManifesto(actor, data, actor.isOwner)}
    </div>`;
  root.append(drawer);
  for (const close of drawer.querySelectorAll("[data-cm-close]")) {
    close.addEventListener("click", () => drawer.remove());
  }
  activatePanelListeners(drawer, actor, data);
}

function renderManifesto(actor, data, editable) {
  const disabled = editable ? "" : "disabled";
  const readonly = editable ? "" : "readonly";
  return `
    <div class="cm-manifesto" data-cm-form>
      <header class="cm-title-block">
        <div>
          <p class="cm-kicker">${escapeHTML(actor.name)}</p>
          <h1>${escapeHTML(game.i18n.localize("CM.Title"))}</h1>
        </div>
        <div class="cm-save-state" data-cm-save-state aria-live="polite"></div>
      </header>

      ${editable ? "" : `<p class="cm-readonly"><i class="fa-solid fa-lock"></i> ${escapeHTML(game.i18n.localize("CM.ReadOnly"))}</p>`}

      <div class="cm-layout">
        <section class="cm-questions" aria-label="Character Manifesto questions">
          <label class="cm-field cm-name-field">
            <span>${escapeHTML(game.i18n.localize("CM.CharacterName"))}</span>
            <input type="text" value="${escapeAttr(actor.name)}" readonly>
          </label>

          <label class="cm-field">
            <span>${escapeHTML(game.i18n.localize("CM.Pronouns"))}</span>
            <input type="text" data-cm-path="pronouns" value="${escapeAttr(data.pronouns)}" placeholder="He/Him, She/Her, They/Them..." ${readonly}>
          </label>

          ${renderQuestion("manifesto", "CM.Manifesto", "CM.ManifestoHint", data.manifesto, readonly)}
          ${renderQuestion("why", "CM.Why", "CM.WhyHint", data.why, readonly)}
          ${renderQuestion("obstacle", "CM.Obstacle", "CM.ObstacleHint", data.obstacle, readonly)}
          ${renderQuestion("approach", "CM.Approach", "CM.ApproachHint", data.approach, readonly)}
        </section>

        <aside class="cm-tracks" aria-label="Story tracks">
          <div class="cm-tracks-heading">
            <div>
              <h2>${escapeHTML(game.i18n.localize("CM.StoryTracks"))}</h2>
              <p>${escapeHTML(game.i18n.localize("CM.StoryTracksHint"))}</p>
            </div>
            <button type="button" class="cm-add-track" data-cm-action="add-bar" ${disabled}>
              <i class="fa-solid fa-plus"></i> ${escapeHTML(game.i18n.localize("CM.AddTrack"))}
            </button>
          </div>
          <div class="cm-bars" data-cm-bars>
            ${data.bars.map((bar, index) => renderBar(bar, index, editable)).join("")}
          </div>
        </aside>
      </div>
    </div>`;
}

function renderQuestion(path, labelKey, hintKey, value, readonly) {
  return `
    <label class="cm-field cm-question-field">
      <span>${escapeHTML(game.i18n.localize(labelKey))}</span>
      <small>${escapeHTML(game.i18n.localize(hintKey))}</small>
      <textarea data-cm-path="${path}" rows="3" ${readonly}>${escapeHTML(value)}</textarea>
    </label>`;
}

function renderBar(bar, index, editable) {
  const percentage = bar.max ? Math.round((bar.value / bar.max) * 100) : 0;
  const disabled = editable ? "" : "disabled";
  return `
    <article class="cm-bar-card" data-cm-bar-id="${escapeAttr(bar.id)}" style="--cm-fill:${percentage}%">
      <div class="cm-bar-header">
        <input class="cm-bar-label" type="text" value="${escapeAttr(bar.label)}" aria-label="${escapeAttr(game.i18n.localize("CM.TrackName"))}" ${disabled}>
        <button type="button" class="cm-remove-track" data-cm-action="remove-bar" data-tooltip="${escapeAttr(game.i18n.localize("CM.RemoveTrack"))}" ${disabled}>
          <i class="fa-solid fa-trash"></i>
        </button>
      </div>

      <div class="cm-bar-value-line">
        <input class="cm-range" type="range" min="0" max="${bar.max}" step="1" value="${bar.value}" ${disabled}>
        <output class="cm-current-value">${bar.value}</output>
        <span class="cm-slash">/</span>
        <input class="cm-bar-max" type="number" min="1" max="20" step="1" value="${bar.max}" aria-label="${escapeAttr(game.i18n.localize("CM.Maximum"))}" ${disabled}>
      </div>

      <div class="cm-pips" aria-label="${escapeAttr(bar.label)} values">
        ${Array.from({ length: bar.max + 1 }, (_, value) => `
          <button type="button" class="cm-pip ${value <= bar.value ? "filled" : ""}" data-cm-value="${value}" aria-label="Set ${escapeAttr(bar.label)} to ${value}" ${disabled}>
            <span>${value}</span>
          </button>`).join("")}
      </div>
    </article>`;
}

function activatePanelListeners(container, actor, data) {
  if (!actor.isOwner) return;
  const form = container.querySelector("[data-cm-form]");
  if (!form) return;

  const state = data;
  let saveTimer = null;

  const scheduleSave = (delay = 250) => {
    clearTimeout(saveTimer);
    setSaveState(form, "saving");
    saveTimer = setTimeout(async () => {
      try {
        await setManifestoData(actor, state);
        setSaveState(form, "saved");
      } catch (error) {
        console.error(`${MODULE_ID} | Failed to save`, error);
        setSaveState(form, "error");
        ui.notifications.error(game.i18n.localize("CM.SaveFailed"));
      }
    }, delay);
  };

  for (const input of form.querySelectorAll("[data-cm-path]")) {
    const path = input.dataset.cmPath;
    input.addEventListener("input", () => {
      state[path] = input.value;
      setSaveState(form, "dirty");
    });
    input.addEventListener("change", () => scheduleSave(50));
    input.addEventListener("blur", () => scheduleSave(50));
  }

  form.addEventListener("input", event => {
    const barCard = event.target.closest?.("[data-cm-bar-id]");
    if (!barCard) return;
    const bar = state.bars.find(entry => entry.id === barCard.dataset.cmBarId);
    if (!bar) return;

    if (event.target.matches(".cm-range")) {
      bar.value = clampNumber(event.target.value, 0, bar.max, bar.value);
      updateBarCard(barCard, bar);
      setSaveState(form, "dirty");
    }

    if (event.target.matches(".cm-bar-label")) {
      bar.label = event.target.value;
      setSaveState(form, "dirty");
    }
  });

  form.addEventListener("change", event => {
    const barCard = event.target.closest?.("[data-cm-bar-id]");
    if (!barCard) return;
    const bar = state.bars.find(entry => entry.id === barCard.dataset.cmBarId);
    if (!bar) return;

    if (event.target.matches(".cm-bar-max")) {
      bar.max = clampNumber(event.target.value, 1, 20, bar.max);
      bar.value = clampNumber(bar.value, 0, bar.max, 0);
      rerenderBars(form, actor, state);
      scheduleSave(50);
      return;
    }

    if (event.target.matches(".cm-range, .cm-bar-label")) scheduleSave(50);
  });

  form.addEventListener("click", event => {
    const actionButton = event.target.closest?.("[data-cm-action]");
    if (actionButton) {
      event.preventDefault();
      const action = actionButton.dataset.cmAction;
      if (action === "add-bar") {
        state.bars.push(normalizeBar({
          id: foundry.utils.randomID(),
          label: game.i18n.localize("CM.NewTrack"),
          value: 0,
          max: 5
        }, state.bars.length));
        rerenderBars(form, actor, state);
        scheduleSave(50);
        return;
      }
      if (action === "remove-bar") {
        const card = actionButton.closest("[data-cm-bar-id]");
        state.bars = state.bars.filter(bar => bar.id !== card?.dataset.cmBarId);
        if (!state.bars.length) state.bars.push(normalizeBar(foundry.utils.deepClone(DEFAULT_DATA.bars[0])));
        rerenderBars(form, actor, state);
        scheduleSave(50);
        return;
      }
    }

    const pip = event.target.closest?.(".cm-pip[data-cm-value]");
    if (!pip) return;
    event.preventDefault();
    const card = pip.closest("[data-cm-bar-id]");
    const bar = state.bars.find(entry => entry.id === card?.dataset.cmBarId);
    if (!bar) return;
    bar.value = clampNumber(pip.dataset.cmValue, 0, bar.max, bar.value);
    updateBarCard(card, bar);
    scheduleSave(50);
  });
}

function rerenderBars(form, actor, state) {
  const bars = form.querySelector("[data-cm-bars]");
  if (!bars) return;
  bars.innerHTML = state.bars.map((bar, index) => renderBar(bar, index, actor.isOwner)).join("");
}

function updateBarCard(card, bar) {
  const percentage = bar.max ? Math.round((bar.value / bar.max) * 100) : 0;
  card.style.setProperty("--cm-fill", `${percentage}%`);
  const range = card.querySelector(".cm-range");
  if (range) {
    range.max = String(bar.max);
    range.value = String(bar.value);
  }
  const output = card.querySelector(".cm-current-value");
  if (output) output.textContent = String(bar.value);
  for (const pip of card.querySelectorAll(".cm-pip")) {
    pip.classList.toggle("filled", Number(pip.dataset.cmValue) <= bar.value);
  }
}

function setSaveState(form, status) {
  const element = form.querySelector("[data-cm-save-state]");
  if (!element) return;
  element.className = `cm-save-state ${status}`;
  if (status === "saving") element.innerHTML = `<i class="fa-solid fa-spinner fa-spin"></i> ${escapeHTML(game.i18n.localize("CM.Saving"))}`;
  else if (status === "saved") element.innerHTML = `<i class="fa-solid fa-check"></i> ${escapeHTML(game.i18n.localize("CM.Saved"))}`;
  else if (status === "error") element.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> ${escapeHTML(game.i18n.localize("CM.SaveFailed"))}`;
  else element.textContent = "";
}

function clampNumber(value, min, max, fallback) {
  const number = Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, Math.round(number)));
}

function cssEscape(value) {
  return globalThis.CSS?.escape ? CSS.escape(String(value)) : String(value).replace(/[^a-zA-Z0-9_-]/g, "\\$&");
}

function escapeHTML(value) {
  const div = document.createElement("div");
  div.textContent = String(value ?? "");
  return div.innerHTML;
}

function escapeAttr(value) {
  return escapeHTML(value).replace(/`/g, "&#96;");
}
