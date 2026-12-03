/* calculator.js: Section 7 (carbon calculator) */
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
let shownTotal = 0;            // currently displayed number, tweened toward the real total
function animateOut(target){
  if (reduceMotion) { $("#calcOut").textContent = Math.round(target).toLocaleString() + " kg CO₂"; shownTotal = target; return; }
  const start = shownTotal, startTime = performance.now(), dur = 450;
  function step(now){
    const p = Math.min(1, (now - startTime) / dur);
    const eased = 1 - Math.pow(1 - p, 3);                         // ease-out cubic
    shownTotal = start + (target - start) * eased;
    $("#calcOut").textContent = Math.round(shownTotal).toLocaleString() + " kg CO₂";
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}
function calc(){
  const t = TREES[$("#calcTree").value], n = +$("#calcCount").value || 1, yrs = +$("#calcYears").value;
  $("#feature").dataset.tree = $("#calcTree").value;             // recolor section for chosen tree
  $("#yrLabel").textContent = yrs;
  let total = 0;
  // Young trees absorb less: uptake grows linearly until the tree is 20 years old
  for (let y = 1; y <= yrs; y++) total += t.co2 * Math.min(y,20)/20;
  total *= n;
  animateOut(total);
  $("#calcEq").textContent = `About the CO₂ from driving a car roughly ${Math.round(total/0.17).toLocaleString()} km (estimate at 0.17 kg CO₂ per km).`;
}
["calcTree","calcCount","calcYears"].forEach(id => $("#"+id).addEventListener("input", calc));

