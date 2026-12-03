/* location.js: Section 4 (place details + interactive OpenStreetMap) */
renderers.location = key => {
  const m = TREES[key].map, d = 0.01;                          // d = how zoomed out the map is
  $("#map").src = `https://www.openstreetmap.org/export/embed.html?bbox=${m.lon-d},${m.lat-d},${m.lon+d},${m.lat+d}&layer=mapnik&marker=${m.lat},${m.lon}`;
  $("#locBody").innerHTML = `<div class="grid" style="margin-bottom:1rem">
    <div class="card"><h3>${iconChip("pin")}Place</h3><p>${m.area}<br>GPS: ${m.gps}<br>Landmarks: ${m.near}</p></div>
    <div class="card"><h3>${iconChip("check")}Why it suits the tree</h3><p>${m.suit}</p></div>
    <div class="card"><h3>${iconChip("users")}Community context</h3><p>${m.owner}</p></div></div>`;
  $("#locPhotos").innerHTML = m.photos.map((p,i)=>photo(p,`Surroundings of the ${key} planting site, photo ${i+1}`)).join("");
};
