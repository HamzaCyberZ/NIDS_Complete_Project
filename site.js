const titles = {
  overview: "System Overview",
  eda: "Exploratory Data Analysis",
  models: "Trained Machine Learning Models",
  results: "Evaluation Analytics Matrix",
  reports: "Generated Pipeline Artifacts",
  predict: "Interactive Simulation Sandbox",
};

const titleEl = document.querySelector("#view-title");
const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");

navItems.forEach((button) => {
  button.addEventListener("click", () => {
    const target = button.dataset.view;
    navItems.forEach((item) => item.classList.toggle("active", item === button));
    views.forEach((view) => view.classList.toggle("active", view.id === target));
    titleEl.textContent = titles[target];
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

const form = document.querySelector("#predict-form");
const result = document.querySelector("#prediction-result");
const attackSample = document.querySelector("#attack-sample");
const normalSample = document.querySelector("#normal-sample");

function setValues(values) {
  Object.entries(values).forEach(([name, value]) => {
    form.elements[name].value = value;
  });
}

function analyzeTraffic(event) {
  event.preventDefault();

  const port = Number(form.elements.port.value);
  const fwdPackets = Number(form.elements.fwd.value);
  const synFlags = Number(form.elements.syn.value);

  let score = 0;
  const reasons = [];

  if ([21, 22, 23, 3306].includes(port)) {
    score += 0.35;
    reasons.push("sensitive destination port");
  }

  if (fwdPackets > 50) {
    score += 0.35;
    reasons.push("high forward packet count");
  }

  if (synFlags > 5) {
    score += 0.4;
    reasons.push("elevated SYN flag indicators");
  }

  const isAnomaly = score > 0.4;
  const confidence = isAnomaly ? Math.min(score * 100, 100) : Math.max(0, 100 - score * 100);
  const reasonText = reasons.length ? reasons.join(", ") : "baseline traffic pattern";

  result.className = `result-panel ${isAnomaly ? "attack" : "normal"}`;
  result.innerHTML = `
    <strong>${isAnomaly ? "INTRUSION / ANOMALY DETECTED" : "SYSTEM TRAFFIC NORMAL"}</strong>
    <span>${isAnomaly ? "High probability threat signatures matched." : "Network payload values match normal baseline thresholds."}</span>
    <span>Reason: ${reasonText}</span>
    <span>Pipeline Confidence Score: ${confidence.toFixed(1)}%</span>
    <div class="score-bar" style="--score: ${confidence.toFixed(1)}%; --bar: ${isAnomaly ? "var(--red)" : "var(--green)"}"><i></i></div>
  `;
}

form.addEventListener("submit", analyzeTraffic);

attackSample.addEventListener("click", () => {
  setValues({
    port: 22,
    duration: 2400000,
    fwd: 96,
    back: 3,
    volume: 8400,
    syn: 9,
  });
  form.requestSubmit();
});

normalSample.addEventListener("click", () => {
  setValues({
    port: 80,
    duration: 1000000,
    fwd: 10,
    back: 8,
    volume: 1000,
    syn: 1,
  });
  form.requestSubmit();
});
