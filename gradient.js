const colorCount = document.getElementById("colorCount");
const colorInputsContainer = document.getElementById("colorInputsContainer");
const preview = document.getElementById("gradientPreview");
const cssCode = document.getElementById("cssCode");
const angle = document.getElementById("angle");
const angleValue = document.getElementById("angleValue");
const copyStatus = document.getElementById("copyStatus");
const colorCountLabel = document.getElementById("colorCountLabel");
const defaults = ["#ff6b6b", "#6c63ff", "#42c6a5", "#ffc857", "#ed6a9d"];
let colors = defaults.slice(0, 2);

function renderColorInputs() {
  const count = Number(colorCount.value);
  colors = Array.from({ length: count }, (_, index) => colors[index] || defaults[index]);
  colorInputsContainer.innerHTML = "";
  colors.forEach((color, index) => {
    const row = document.createElement("div");
    row.className = "color-row";
    const picker = document.createElement("input");
    picker.type = "color";
    picker.value = color;
    picker.setAttribute("aria-label", `Choose color ${index + 1}`);
    const name = document.createElement("span");
    name.className = "color-name";
    name.textContent = `Color stop ${index + 1}`;
    const hex = document.createElement("input");
    hex.className = "color-hex";
    hex.value = color.toUpperCase();
    hex.readOnly = true;
    hex.setAttribute("aria-label", `Hex value for color ${index + 1}`);
    picker.addEventListener("input", () => {
      colors[index] = picker.value;
      hex.value = picker.value.toUpperCase();
      updateGradient();
    });
    row.append(picker, name, hex);
    colorInputsContainer.appendChild(row);
  });
  updateGradient();
}

function updateGradient() {
  const degrees = Number(angle.value);
  const gradient = `linear-gradient(${degrees}deg, ${colors.join(", ")})`;
  preview.style.background = gradient;
  cssCode.textContent = `background: ${gradient};`;
  angleValue.value = `${degrees}°`;
  angleValue.textContent = `${degrees}°`;
  colorCountLabel.textContent = `${colors.length} COLORS`;
  copyStatus.textContent = "Paste this into your stylesheet and make it yours.";
}

function applyPalette(palette) {
  colors = palette.split(",");
  colorCount.value = String(colors.length);
  renderColorInputs();
}

colorCount.addEventListener("change", renderColorInputs);
angle.addEventListener("input", updateGradient);

document.getElementById("presets").addEventListener("click", (event) => {
  const preset = event.target.closest("[data-colors]");
  if (preset) applyPalette(preset.dataset.colors);
});

document.getElementById("randomBtn").addEventListener("click", () => {
  const count = Number(colorCount.value);
  colors = Array.from({ length: count }, () => `#${Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0")}`);
  renderColorInputs();
});

document.getElementById("copyBtn").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(cssCode.textContent);
    copyStatus.textContent = "✓ CSS copied to clipboard!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(cssCode);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyStatus.textContent = "Select the CSS above and copy it.";
  }
});

renderColorInputs();
