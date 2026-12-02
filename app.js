/* ==========================================================
   app.js  -  how the site BEHAVES
   It reads SITE, CATEGORIES and PRODUCTS from products.js, then:
     1. puts your brand name on the page
     2. builds the category buttons
     3. draws the product cards
     4. re-draws them when someone searches, sorts or filters
   ========================================================== */

// ---- Step 1: remember what the visitor has chosen ----
let activeCategory = "All";
let searchText = "";
let sortMode = "featured";

// ---- Step 2: grab the page elements we need to change ----
const grid = document.getElementById("products");
const categoryBox = document.getElementById("categories");
const countText = document.getElementById("result-count");
const emptyMessage = document.getElementById("empty");
const searchBox = document.getElementById("search");
const sortBox = document.getElementById("sort");

// ---- Step 3: fill in brand name, tagline, email, year ----
// Any element with data-brand gets the brand name from products.js
document.querySelectorAll("[data-brand]").forEach(function (el) {
  el.textContent = SITE.brandName;
});
document.querySelectorAll("[data-tagline]").forEach(function (el) {
  el.textContent = SITE.tagline;
});
document.querySelectorAll("[data-contact]").forEach(function (el) {
  el.href = "mailto:" + SITE.contactEmail;
  if (el.textContent !== "Contact") el.textContent = SITE.contactEmail;
});
document.title = document.title.replace("Zeus", SITE.brandName);
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ---- Helper: make a link safe. Only allow http / https addresses ----
function isSafeLink(url) {
  return typeof url === "string" && /^https?:\/\//i.test(url);
}

// ---- Helper: build one product card ----
function makeCard(product) {
  const card = document.createElement("article");
  card.className = "card";

  const pic = document.createElement("div");
  pic.className = "card-pic";
  pic.setAttribute("aria-hidden", "true");
  pic.textContent = product.emoji;

  const body = document.createElement("div");
  body.className = "card-body";

  const cat = document.createElement("p");
  cat.className = "card-cat";
  cat.textContent = product.category;

  const title = document.createElement("h3");
  title.textContent = product.name;

  const desc = document.createElement("p");
  desc.className = "card-desc";
  desc.textContent = product.description;

  const price = document.createElement("p");
  price.className = "card-price";
  price.textContent = product.price === null
    ? "Check price at store"
    : SITE.currency + " " + product.price.toLocaleString("en-ZA");

  const note = document.createElement("p");
  note.className = "card-note";
  note.textContent = "Sold by " + product.store + ". Price may change.";

  const button = document.createElement("a");
  button.className = "btn";
  button.textContent = "View deal";
  button.href = isSafeLink(product.link) ? product.link : "#";
  button.target = "_blank";
  // sponsored = tells search engines this is a paid/affiliate link
  // noopener noreferrer = protects your visitors when a new tab opens
  button.rel = "sponsored noopener noreferrer";
  button.setAttribute("aria-label", "View deal for " + product.name + " (opens the store in a new tab)");

  const ad = document.createElement("p");
  ad.className = "card-ad";
  ad.textContent = "Affiliate link";

  body.append(cat, title, desc, price, note, button, ad);
  card.append(pic, body);
  return card;
}

// ---- Step 4: work out which products to show, then draw them ----
function render() {
  const words = searchText.trim().toLowerCase();

  // Keep only products that match the category AND the search words
  let list = PRODUCTS.filter(function (p) {
    const inCategory = activeCategory === "All" || p.category === activeCategory;
    const text = (p.name + " " + p.description + " " + p.category + " " + p.store).toLowerCase();
    return inCategory && text.includes(words);
  });

  // Sort a copy of the list. Products with no price go last.
  if (sortMode === "price-low") {
    list.sort(function (a, b) { return (a.price ?? Infinity) - (b.price ?? Infinity); });
  } else if (sortMode === "price-high") {
    list.sort(function (a, b) { return (b.price ?? -1) - (a.price ?? -1); });
  } else if (sortMode === "name") {
    list.sort(function (a, b) { return a.name.localeCompare(b.name); });
  }

  // Clear the grid, then add one card per product
  grid.replaceChildren();
  list.forEach(function (p) { grid.appendChild(makeCard(p)); });

  countText.textContent = list.length === 1 ? "1 product" : list.length + " products";
  emptyMessage.hidden = list.length !== 0;
}

// ---- Step 5: build the category buttons ----
function buildCategories() {
  ["All"].concat(CATEGORIES).forEach(function (name) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "chip";
    b.textContent = name;
    b.setAttribute("aria-pressed", name === activeCategory ? "true" : "false");
    b.addEventListener("click", function () {
      activeCategory = name;
      categoryBox.querySelectorAll(".chip").forEach(function (c) {
        c.setAttribute("aria-pressed", c.textContent === name ? "true" : "false");
      });
      render();
    });
    categoryBox.appendChild(b);
  });
}

// ---- Step 6: wire up search and sort, then start ----
// These only exist on the home page, so we check first.
if (grid) {
  searchBox.addEventListener("input", function () {
    searchText = searchBox.value;
    render();
  });
  sortBox.addEventListener("change", function () {
    sortMode = sortBox.value;
    render();
  });
  buildCategories();
  render();
}
