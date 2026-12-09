const scenarios = {
  stack: { task: "叠方块", lighting: "全局光色" },
  eggplant: { task: "茄子入锅", lighting: "聚焦高光" },
  carrot: { task: "胡萝卜上盘", lighting: "场景变暗" },
};
const strengths = { low: "低", middle: "中", high: "高" };
const scenario = document.querySelector("#scenario");
const magnitude = document.querySelector("#magnitude");
const baseline = document.querySelector("#baseline");
const perturbed = document.querySelector("#perturbed");

function updateComparison() {
  const { task, lighting } = scenarios[scenario.value];
  baseline.src = `./assets/${scenario.value}-baseline.jpg`;
  baseline.alt = `${task}场景的基准光照`;
  perturbed.src = `./assets/${scenario.value}-${magnitude.value}.jpg`;
  perturbed.alt = `${task}场景的${strengths[magnitude.value]}强度扰动（${lighting}）`;
}

scenario.addEventListener("change", updateComparison);
magnitude.addEventListener("change", updateComparison);
updateComparison();
document.querySelector("#demo-controls").hidden = false;

const copy = document.querySelector("#copy");
const copyStatus = document.querySelector("#copy-status");
if (navigator.clipboard?.writeText) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(document.querySelector("#command").textContent);
      copy.textContent = "已复制";
      copyStatus.textContent = "评测命令已复制";
    } catch {
      copy.textContent = "复制命令";
      copyStatus.textContent = "复制失败，请选中命令手动复制";
    }
  });
}
