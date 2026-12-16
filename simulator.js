const modules = [
  { id: "glimmer", name: "Glimmer-7", family: "OIL / FICTIONAL", color: "mint", effects: [78, 20, 12, 14], irritancy: 12 },
  { id: "poreline", name: "Poreline-X", family: "PORE / FICTIONAL", color: "lilac", effects: [16, 82, 18, 8], irritancy: 18 },
  { id: "calmwave", name: "Calmwave", family: "CALM / FICTIONAL", color: "blue", effects: [8, 18, 84, 18], irritancy: 10 },
  { id: "softlock", name: "Softlock-3", family: "BARRIER / FICTIONAL", color: "amber", effects: [12, 8, 15, 86], irritancy: 6 },
  { id: "triune", name: "Triune Mist", family: "BLEND / FICTIONAL", color: "rose", effects: [42, 43, 42, 24], irritancy: 26 },
  { id: "nightglass", name: "Nightglass", family: "WILDCARD / FICTIONAL", color: "violet", effects: [35, 38, 21, 41], irritancy: 33 },
];

const blend = new Map();
let customId = 0;
let draggedModuleId = null;

const library = document.querySelector("#component-library");
const blendList = document.querySelector("#blend-list");
const emptyState = document.querySelector("#empty-state");
const dropZone = document.querySelector("#drop-zone");
const mixCount = document.querySelector("#mix-count");
const formSelect = document.querySelector("#blend-form");

const signalControls = [
  { id: "signal-oil", output: "signal-oil-value" },
  { id: "signal-pore", output: "signal-pore-value" },
  { id: "signal-calm", output: "signal-calm-value" },
  { id: "signal-barrier", output: "signal-barrier-value" },
];

function moduleById(id) {
  return modules.find((item) => item.id === id);
}

function renderLibrary() {
  library.replaceChildren();

  modules.forEach((item) => {
    const card = document.createElement("article");
    card.className = `module-card module-${item.color}`;
    card.draggable = true;
    card.dataset.moduleId = item.id;

    const orb = document.createElement("span");
    orb.className = "module-orb";
    orb.setAttribute("aria-hidden", "true");
    const copy = document.createElement("div");
    copy.className = "module-copy";
    const family = document.createElement("span");
    family.textContent = item.family;
    const name = document.createElement("strong");
    name.textContent = item.name;
    const note = document.createElement("small");
    note.textContent = "TOY PROFILE · NO CHEMISTRY";
    copy.append(family, name, note);

    const add = document.createElement("button");
    add.className = "add-module";
    add.type = "button";
    add.textContent = "+";
    add.setAttribute("aria-label", `Add fictional module ${item.name}`);
    add.addEventListener("click", () => addToBlend(item.id));

    card.append(orb, copy, add);
    card.addEventListener("dragstart", (event) => {
      draggedModuleId = item.id;
      event.dataTransfer?.setData("text/plain", item.id);
      if (event.dataTransfer) event.dataTransfer.effectAllowed = "copy";
    });
    card.addEventListener("dragend", () => { draggedModuleId = null; });
    library.append(card);
  });

  document.querySelector("#library-count").textContent = `${String(modules.length).padStart(2, "0")} MODULES`;
}

function addToBlend(id) {
  if (!moduleById(id)) return;
  blend.set(id, (blend.get(id) ?? 0) + 1);
  renderBlend();
}

function changeQuantity(id, delta) {
  const next = (blend.get(id) ?? 0) + delta;
  if (next <= 0) blend.delete(id);
  else blend.set(id, next);
  renderBlend();
}

function renderBlend() {
  blendList.replaceChildren();
  let total = 0;

  blend.forEach((quantity, id) => {
    const item = moduleById(id);
    if (!item) return;
    total += quantity;

    const row = document.createElement("li");
    row.className = `blend-item module-${item.color}`;
    const copy = document.createElement("div");
    copy.className = "blend-item-copy";
    const name = document.createElement("strong");
    name.textContent = item.name;
    const family = document.createElement("small");
    family.textContent = item.family;
    copy.append(name, family);

    const quantityControls = document.createElement("div");
    quantityControls.className = "quantity-controls";
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "−";
    remove.setAttribute("aria-label", `Remove one ${item.name}`);
    remove.addEventListener("click", () => changeQuantity(id, -1));
    const count = document.createElement("output");
    count.textContent = String(quantity);
    const add = document.createElement("button");
    add.type = "button";
    add.textContent = "+";
    add.setAttribute("aria-label", `Add one ${item.name}`);
    add.addEventListener("click", () => changeQuantity(id, 1));
    quantityControls.append(remove, count, add);
    row.append(copy, quantityControls);
    blendList.append(row);
  });

  emptyState.hidden = total > 0;
  mixCount.textContent = `${total} ${total === 1 ? "COMPONENT" : "COMPONENTS"}`;
  document.querySelector("#run-button").disabled = total === 0;
  resetResultIfEdited();
}

dropZone.addEventListener("dragover", (event) => {
  event.preventDefault();
  dropZone.classList.add("is-drag-over");
  if (event.dataTransfer) event.dataTransfer.dropEffect = "copy";
});
dropZone.addEventListener("dragleave", (event) => {
  if (!dropZone.contains(event.relatedTarget)) dropZone.classList.remove("is-drag-over");
});
dropZone.addEventListener("drop", (event) => {
  event.preventDefault();
  dropZone.classList.remove("is-drag-over");
  const id = event.dataTransfer?.getData("text/plain") || draggedModuleId;
  if (id) addToBlend(id);
});

document.querySelector("#custom-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const nameInput = document.querySelector("#custom-name");
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.focus();
    return;
  }

  const effects = ["custom-oil", "custom-pore", "custom-calm", "custom-barrier"]
    .map((id) => Math.max(0, Math.min(100, Number(document.querySelector(`#${id}`).value) || 0)));
  const id = `imaginary-${customId++}`;
  const colors = ["mint", "lilac", "blue", "amber", "rose", "violet"];
  modules.push({
    id,
    name: name.slice(0, 24),
    family: "CUSTOM / FICTIONAL",
    color: colors[customId % colors.length],
    effects,
    irritancy: 0,
  });

  nameInput.value = "";
  renderLibrary();
  addToBlend(id);
});

document.querySelector("#clear-button").addEventListener("click", () => {
  blend.clear();
  renderBlend();
});

signalControls.forEach(({ id, output }) => {
  const input = document.querySelector(`#${id}`);
  const readout = document.querySelector(`#${output}`);
  input.addEventListener("input", () => {
    readout.textContent = input.value;
    input.style.setProperty("--value", `${input.value}%`);
    resetResultIfEdited();
  });
  input.style.setProperty("--value", `${input.value}%`);
});

function resetResult() {
  document.querySelector("#score-number").textContent = "—";
  document.querySelector("#score-percent").textContent = "";
  document.querySelector("#result-heading").textContent = "Ready when you are";
  document.querySelector("#result-title").textContent = "Add a fictional component";
  document.querySelector("#result-message").textContent = "The score is generated from arbitrary toy values. It cannot say whether a real product works or is safe.";
  document.querySelector("#result-metrics").hidden = true;
}

function resetResultIfEdited() {
  document.querySelector("#result-panel").classList.remove("has-result");
  resetResult();
}

function clamp(value, minimum, maximum) {
  return Math.max(minimum, Math.min(maximum, value));
}

function runSimulation() {
  const totalCount = [...blend.values()].reduce((sum, quantity) => sum + quantity, 0);
  if (totalCount === 0) return;

  const scenario = signalControls.map(({ id }) => Number(document.querySelector(`#${id}`).value) / 100);
  const targets = [0, 1, 2, 3].map((factor) => {
    let accumulated = 0;
    blend.forEach((quantity, id) => {
      const item = moduleById(id);
      if (item) accumulated += (item.effects[factor] / 100) * quantity;
    });
    return 1 - Math.exp(-accumulated * 0.8);
  });

  const totalWeight = scenario.reduce((sum, value) => sum + value, 0) || 1;
  const coverage = targets.reduce((sum, value, index) => sum + value * scenario[index], 0) / totalWeight;
  const diversity = Math.min(0.18, Math.max(0, blend.size - 1) * 0.045);
  const moduleIrritancy = [...blend.entries()].reduce((sum, [id, quantity]) => {
    const item = moduleById(id);
    return sum + (item ? item.irritancy * quantity : 0);
  }, 0);
  const fictionalStress = Math.min(0.25, moduleIrritancy / 260);
  const formatBonus = { cream: 0.02, gel: 0.01, patch: -0.02, injection: -0.01 }[formSelect.value] ?? 0;
  const modeledChance = Math.round(clamp(18 + coverage * 60 + diversity * 100 + formatBonus * 100 - fictionalStress * 34, 3, 96));

  document.querySelector("#score-number").textContent = String(modeledChance);
  document.querySelector("#score-percent").textContent = "%";
  document.querySelector("#result-heading").textContent = "Sandbox run complete";
  document.querySelector("#result-title").textContent = "Fictional success chance";
  document.querySelector("#result-message").textContent = "This number is produced only by arbitrary toy rules. It is not a real-world probability, medical result, or safety assessment.";
  const metrics = document.querySelector("#result-metrics");
  metrics.replaceChildren();
  [
    ["Toy pathway coverage", `${Math.round(coverage * 100)}%`],
    ["Imaginary modules", String(blend.size)],
    ["Virtual format", formSelect.options[formSelect.selectedIndex].text],
  ].forEach(([label, value]) => {
    const metric = document.createElement("span");
    metric.textContent = `${label}: ${value}`;
    metrics.append(metric);
  });
  metrics.hidden = false;
  document.querySelector("#result-panel").classList.add("has-result");
}

formSelect.addEventListener("change", resetResultIfEdited);
document.querySelector("#run-button").addEventListener("click", runSimulation);
renderLibrary();
renderBlend();
