/* why.js: Section 2 (personal narratives; both shown, selected one highlighted) */
renderers.why = key => {
  $("#whyBody").innerHTML = Object.entries(TREES).map(([k,t]) => `
    <article class="card" data-tree="${k}" style="opacity:${k===key?1:.55}">
      <h3>${t.owner}</h3>${photo(k==="mango"?"images/diane-story.jpg":"images/ruther-story.jpg", t.owner+" at the planting site")}
      ${t.story.map(p=>`<p>${p}</p>`).join("")}
    </article>`).join("");
};
