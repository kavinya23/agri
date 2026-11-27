// Product catalogue: edit the array to change what is sold
var PRODUCTS = [
  {name:"Paddy rice",cat:"Grains",season:"Sep–Jan",price:"₹48 / kg"},
  {name:"Finger millet (ragi)",cat:"Grains",season:"Oct–Feb",price:"₹60 / kg"},
  {name:"Tomatoes",cat:"Vegetables",season:"All year",price:"₹30 / kg"},
  {name:"Brinjal",cat:"Vegetables",season:"All year",price:"₹35 / kg"},
  {name:"Okra",cat:"Vegetables",season:"Mar–Aug",price:"₹40 / kg"},
  {name:"Bananas",cat:"Fruits",season:"All year",price:"₹45 / dozen"},
  {name:"Mangoes",cat:"Fruits",season:"Apr–Jul",price:"₹90 / kg"},
  {name:"Turmeric",cat:"Spices",season:"Jan–Mar",price:"₹120 / kg"},
  {name:"Farm milk",cat:"Dairy",season:"All year",price:"₹55 / litre"},
  {name:"Fresh eggs",cat:"Dairy",season:"All year",price:"₹8 / egg"}
];
(function () {
  var grid = document.getElementById("product-grid"), chips = document.getElementById("chips"), q = document.getElementById("search");
  var cats = ["All"].concat(PRODUCTS.map(function (p) { return p.cat; }).filter(function (c, i, a) { return a.indexOf(c) === i; }));
  var active = "All";
  chips.innerHTML = cats.map(function (c) { return '<button class="chip' + (c === "All" ? " on" : "") + '" data-c="' + c + '">' + c + "</button>"; }).join("");
  function render() {
    var term = q.value.trim().toLowerCase();
    var list = PRODUCTS.filter(function (p) { return (active === "All" || p.cat === active) && p.name.toLowerCase().indexOf(term) > -1; });
    grid.innerHTML = list.length ? list.map(function (p) {
      return '<article class="card"><span class="tag">' + p.cat + "</span><h3>" + p.name + "</h3><p>Season: " + p.season +
        '</p><p class="price">' + p.price + '</p><a href="contact.html?product=' + encodeURIComponent(p.name) + '">Enquire about this</a></article>';
    }).join("") : "<p>No products match. Try a different search or category.</p>";
  }
  chips.addEventListener("click", function (e) {
    if (!e.target.dataset.c) return;
    active = e.target.dataset.c;
    [].forEach.call(chips.children, function (b) { b.classList.toggle("on", b === e.target); });
    render();
  });
  q.addEventListener("input", render);
  render();
})();
