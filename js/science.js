/* science.js: Section 3 (species profile, comparison table, references) */
renderers.science = key => {
  const s = TREES[key].sci;
  $("#sciBody").innerHTML = `<div class="grid">
    <div class="card"><h3>${iconChip("seed")}Species profile</h3><p><i>${s.sci}</i><br>Family: ${s.family}<br>Origin: ${s.origin}<br>Status: ${s.status}</p></div>
    <div class="card"><h3>${iconChip("ruler")}Biology</h3><p>Growth: ${s.growth}<br>Height: ${s.height}<br>Roots: ${s.roots}<br>Leaves: ${s.leaf}<br>Bark: ${s.bark}<br>Flowering: ${s.flower}<br>Lifespan: ${s.life}</p></div>
    <div class="card"><h3>${iconChip("globe")}Ecology</h3><p>Habitat: ${s.habitat}<br>Soil: ${s.soil}<br>Water: ${s.water}<br>Sunlight: ${s.sun}<br>${s.eco}</p></div>
    <div class="card"><h3>${iconChip("shield")}Environmental benefits</h3><p>${s.benefit}</p></div>
    <div class="card"><h3>${iconChip("sun")}Photosynthesis and climate</h3><p>${s.photo}</p></div>
    <div class="card science-status"><h3>${iconChip("shield")}Conservation status</h3>
      <p><strong>IUCN Red List:</strong> ${s.iucn}<br><strong>DENR DAO 2017-11:</strong> ${s.denr}</p>
      <p class="science-note">“Not assessed” or “not listed” does not mean the species is confirmed Least Concern. Statuses reflect the cited lists.</p>
    </div>
    <div class="card"><h3>${iconChip("leaf")}A fun little fact!</h3><p>${s.funFact}</p></div></div>`;
};

// Comparison table (built once from both trees)
{ const m=TREES.mango.sci, l=TREES.lanzones.sci;
  $("#compare").innerHTML = `<tr><th>Trait</th><th>Mango</th><th>Lanzones</th></tr>` +
    [["Family","family"],["Mature height","height"],["Growth","growth"],["Sunlight","sun"],["Water","water"],["Roots","roots"]]
      .map(([n,k]) => `<tr><td><b>${n}</b></td><td>${m[k]}</td><td>${l[k]}</td></tr>`).join(""); }

$("#refs").innerHTML = REFS.map(r => `<li>${r}</li>`).join("");
