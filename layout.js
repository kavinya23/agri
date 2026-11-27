// Shared header + footer, mobile menu, active link
(function () {
  var pages = [["index.html","Home"],["about.html","About"],["products.html","Products"],["services.html","Services"],["contact.html","Contact"]];
  var here = location.pathname.split("/").pop() || "index.html";
  var links = pages.map(function (p) {
    return '<a href="' + p[0] + '"' + (p[0] === here ? ' class="active" aria-current="page"' : "") + ">" + p[1] + "</a>";
  }).join("");
  document.getElementById("site-header").outerHTML =
    '<header class="site-header"><div class="wrap"><a class="logo" href="index.html">Greenfield<span>Farms</span></a>' +
    '<button class="menu-btn" aria-expanded="false" aria-controls="nav">Menu</button><nav class="nav" id="nav" aria-label="Main">' + links + "</nav></div></header>";
  document.getElementById("site-footer").outerHTML =
    '<footer class="site-footer"><div class="wrap"><div class="foot">' +
    "<div><h3>Greenfield Farms</h3><p>Fresh produce and practical farming support, grown with care.</p></div>" +
    "<div><h3>Visit</h3><p>Farm Road, Salem<br>Tamil Nadu, India<br>Mon–Sat, 7am–5pm</p></div>" +
    '<div><h3>Contact</h3><p><a href="tel:+910000000000">+91 00000 00000</a><br><a href="mailto:hello@greenfieldfarms.example">hello@greenfieldfarms.example</a></p></div>' +
    '</div><div class="copy">© ' + new Date().getFullYear() + " Greenfield Farms. All rights reserved.</div></div></footer>";
  var btn = document.querySelector(".menu-btn"), nav = document.getElementById("nav");
  btn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    btn.setAttribute("aria-expanded", open);
  });
})();
