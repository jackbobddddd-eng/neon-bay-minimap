const defaults = {
  oil: 50,
  buildup: 55,
  inflammation: 35,
  barrier: 25,
};

const controls = {
  oil: {
    input: document.querySelector("#oil-level"),
    output: document.querySelector("#oil-output"),
    illustration: document.querySelector("#oil-group"),
  },
  buildup: {
    input: document.querySelector("#buildup-level"),
    output: document.querySelector("#buildup-output"),
    illustration: document.querySelector("#buildup-group"),
  },
  inflammation: {
    input: document.querySelector("#inflammation-level"),
    output: document.querySelector("#inflammation-output"),
    illustration: document.querySelector("#inflammation-group"),
  },
  barrier: {
    input: document.querySelector("#barrier-level"),
    output: document.querySelector("#barrier-output"),
    illustration: document.querySelector("#barrier-overlay"),
  },
};

const irritationGlow = document.querySelector("#irritation-glow");
const profileLabel = document.querySelector("#compound-label");
const visualTitle = document.querySelector("#visual-title");

function updateIllustration(key) {
  const { input, output, illustration } = controls[key];
  const value = Number(input.value);

  output.value = String(value);
  output.textContent = String(value);
  input.style.setProperty("--value", `${value}%`);

  const visibility = 0.12 + (value / 100) * 0.78;
  illustration.style.opacity = visibility.toFixed(2);

  if (key === "inflammation") {
    irritationGlow.style.opacity = (value / 100) * 0.65;
  }
}

function updateProfileLabel() {
  const label = profileLabel.value.trim();
  visualTitle.textContent = label || "Unspecified profile";
}

Object.keys(controls).forEach((key) => {
  controls[key].input.addEventListener("input", () => updateIllustration(key));
  updateIllustration(key);
});

profileLabel.addEventListener("input", updateProfileLabel);

document.querySelector("#reset-button").addEventListener("click", () => {
  Object.entries(defaults).forEach(([key, value]) => {
    controls[key].input.value = String(value);
    updateIllustration(key);
  });
  profileLabel.value = "";
  document.querySelector("#formula-notes").value = "";
  updateProfileLabel();
});
