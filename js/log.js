/* log.js: Section 5 (monitoring entries + interactive growth chart) */
let points = [];   // canvas coordinates of chart points, used for hover

function drawChart(key){
  const log = TREES[key].log;
  const cv = $("#chart"), ctx = cv.getContext("2d");
  const cs = getComputedStyle($("#log"));
  const color = cs.getPropertyValue("--accent").trim();
  const line = cs.getPropertyValue("--line").trim();
  const muted = cs.getPropertyValue("--muted").trim();
  const W = cv.width, H = cv.height, pad = 50;
  ctx.clearRect(0,0,W,H);
  const hs = log.map(e=>e.h), min = Math.min(...hs)-5, max = Math.max(...hs)+5;
  const x = i => pad + i*(W-2*pad)/(log.length-1);
  const y = h => H-pad - (h-min)/(max-min)*(H-2*pad);
  ctx.strokeStyle = line; ctx.fillStyle = muted; ctx.font = "16px 'Public Sans',sans-serif";
  ctx.beginPath(); ctx.moveTo(pad,pad/2); ctx.lineTo(pad,H-pad); ctx.lineTo(W-pad/2,H-pad); ctx.stroke();  // axes
  ctx.fillText("cm",8,pad/2+5);
  ctx.strokeStyle = color; ctx.lineWidth = 3; ctx.beginPath();
  points = log.map((e,i)=>({x:x(i), y:y(e.h), e}));
  points.forEach((p,i)=> i ? ctx.lineTo(p.x,p.y) : ctx.moveTo(p.x,p.y)); ctx.stroke();
  points.forEach(p => { ctx.fillStyle = color; ctx.beginPath(); ctx.arc(p.x,p.y,7,0,7); ctx.fill();
    ctx.fillStyle = muted; ctx.fillText(p.e.date, p.x-35, H-pad+24); });
}

renderers.log = key => {
  const t = TREES[key], first = t.log[0], last = t.log[t.log.length-1];
  $("#logBody").innerHTML = `<p><b>Total growth:</b> ${last.h - first.h} cm since planting (${first.h} cm to ${last.h} cm).</p>` +
    `<div class="timeline">` + t.log.map((e,i) => {
      const date = new Date(`${e.date}T00:00:00`);
      const label = i % 2 === 0 ? "Timeline 1" : "Timeline 2";
      const displayDate = date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
      return `<div class="timeline-item" data-cond="${e.cond.toLowerCase()}">
        <span class="le-dot"></span>
        <div class="card log-entry">
          ${photo(e.photo, `${t.label} on ${e.date}`)}
          <div><h3>${label}: ${displayDate} <span class="badge">${e.cond}</span></h3>
          <p>Date: ${e.date}<br>Height: ${e.h} cm | Trunk: ${e.d} mm</p><p>${e.note}</p></div>
        </div></div>`;
    }).join("") + `</div>`;
  drawChart(key);
};

// Show details when hovering or tapping near a chart point
const showTip = ev => {
  const cv = $("#chart"), r = cv.getBoundingClientRect(), s = cv.width / r.width;
  const cx = ((ev.touches ? ev.touches[0].clientX : ev.clientX) - r.left) * s;
  const p = points.reduce((a,b) => Math.abs(b.x-cx) < Math.abs(a.x-cx) ? b : a);
  $("#tip").textContent = `${p.e.date}: ${p.e.h} cm, condition ${p.e.cond}`;
};
$("#chart").addEventListener("mousemove", showTip);
$("#chart").addEventListener("touchstart", showTip);
