/* home.js: Section 1 (quick facts on hero cards, click to jump to story) */
const factsHtml = t => t.quick.map(([k,v]) => `<div><b>${k}</b>${v}</div>`).join("");
$("#factsMango").innerHTML = factsHtml(TREES.mango);
$("#factsLanz").innerHTML  = factsHtml(TREES.lanzones);

$$(".tree-card").forEach(c => {
  const go = () => { setTree("why", c.dataset.go); location.hash = "#why"; };
  c.onclick = go; c.onkeydown = e => { if (e.key === "Enter") go(); };
});
