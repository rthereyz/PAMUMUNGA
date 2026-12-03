/* tabs.js: the tab engine used by sections 2 to 5 (why, science, location, log) */
const renderers = {};   // section id -> function that draws that section for a tree
function setTree(sectionId, key){
  const sec = document.getElementById(sectionId);
  sec.dataset.tree = key;                                       // changes accent color via CSS
  $$(`.tabs[data-for="${sectionId}"] button`).forEach(b => b.classList.toggle("on", b.dataset.tree === key));
  renderers[sectionId](key);                                    // redraw content
}
// Create the tab buttons inside every .tabs bar
$$(".tabs").forEach(bar => {
  Object.keys(TREES).forEach(k => {
    const b = document.createElement("button");
    b.dataset.tree = k;
    b.textContent = `${TREES[k].label} (${TREES[k].owner.split(" ")[0]})`;
    b.onclick = () => setTree(bar.dataset.for, k);
    bar.appendChild(b);
  });
});
