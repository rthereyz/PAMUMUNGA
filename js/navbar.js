/* navbar.js: menu button, dark mode, scroll progress bar, active link highlight */
$("#menuBtn").onclick = () => $("#menu").classList.toggle("open");
$$("#menu a").forEach(a => a.onclick = () => $("#menu").classList.remove("open"));   // close menu after tapping a link

$("#themeBtn").onclick = () => {
  const dark = document.documentElement.dataset.theme !== "dark";
  document.documentElement.dataset.theme = dark ? "dark" : "light";
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch(e) {}
  drawChart($("#log").dataset.tree);                              // redraw chart (defined in log.js)
};
try { if (localStorage.getItem("theme") === "dark") document.documentElement.dataset.theme = "dark"; } catch(e) {}

addEventListener("scroll", () => {
  const h = document.documentElement;
  $("#progress").style.width = (h.scrollTop / (h.scrollHeight - h.clientHeight) * 100) + "%";
});

// Highlight the navbar link of the section currently on screen
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting)
  $$("#menu a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id)); }), {threshold:.4});
$$("section").forEach(s => io.observe(s));
