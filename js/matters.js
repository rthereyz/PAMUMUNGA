/* matters.js: Section 6 (SDG cards and pledge box) */
const SDG_ICONS = ["thermo","leaf","wheat","building"];
$("#sdgs").innerHTML = SDGS.map(([t,d],i) =>
  `<details class="sdg card"><summary><span class="ic">${icon(SDG_ICONS[i])}</span><span class="sdg-t">${t}</span><span class="chev">${icon("chevron")}</span></summary><p>${d}</p></details>`
).join("");

$("#pledgeBtn").onclick = () => {
  const n = $("#pledgeName").value.trim() || "Friend";
  let count = 0;
  try { count = +localStorage.getItem("pledges") || 0; localStorage.setItem("pledges", ++count); } catch(e) {}  // remembers pledges in this browser
  $("#pledgeMsg").textContent = `Thank you, ${n}! Pledge saved in this browser (${count} so far). Now go plant it.`;
};
