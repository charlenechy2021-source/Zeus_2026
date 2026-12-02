/* ==========================================================
   products.js  -  YOUR DATA FILE (the only file you edit often)
   ----------------------------------------------------------
   Everything the site shows comes from here. To add a product,
   copy one { ... } block, paste it below, and change the words.
   Keep the commas between blocks!
   ========================================================== */

// 1) Site settings. Change the brand name HERE, once, and every
//    page updates. "Zeus" is a PLACEHOLDER until you confirm it.
const SITE = {
  brandName: "Zeus",
  tagline: "Hand-picked deals for shoppers in Namibia",
  currency: "N$",                       // Namibian dollar
  contactEmail: "hello@example.com"     // replace with your real email
};

// 2) Categories. The filter buttons are built from this list.
const CATEGORIES = ["Fashion", "Beauty", "Electronics", "Home", "Other"];

// 3) Products. EVERYTHING BELOW IS SAMPLE DATA - replace it.
//    - price:  a number, or null if you do not want to show one
//    - link:   your personal affiliate link from the store/network
//    - emoji:  a simple picture stand-in (see the note in the
//              chat about why we avoid copying store photos)
const PRODUCTS = [
  {
    id: 1,
    name: "Everyday Canvas Sneakers",
    category: "Fashion",
    price: 499,
    store: "Example Store",
    emoji: "👟",
    description: "Light, comfortable sneakers that go with almost anything.",
    link: "https://example.com/replace-with-your-affiliate-link"
  },
  {
    id: 2,
    name: "Lightweight Rain Jacket",
    category: "Fashion",
    price: 649,
    store: "Example Store",
    emoji: "🧥",
    description: "Packs small, handy for cool coastal mornings.",
    link: "https://example.com/replace-with-your-affiliate-link"
  },
  {
    id: 3,
    name: "Hydrating Face Moisturiser",
    category: "Beauty",
    price: 189,
    store: "Example Store",
    emoji: "🧴",
    description: "Daily moisturiser with SPF, made for dry desert air.",
    link: "https://example.com/replace-with-your-affiliate-link"
  },
  {
    id: 4,
    name: "Argan Oil Hair Treatment",
    category: "Beauty",
    price: 159,
    store: "Example Store",
    emoji: "💧",
    description: "Smooths and protects hair from sun and wind.",
    link: "https://example.com/replace-with-your-affiliate-link"
  },
  {
    id: 5,
    name: "Wireless Earbuds",
    category: "Electronics",
    price: 799,
    store: "Example Store",
    emoji: "🎧",
    description: "Bluetooth earbuds with a charging case.",
    link: "https://example.com/replace-with-your-affiliate-link"
  },
  {
    id: 6,
    name: "20,000 mAh Power Bank",
    category: "Electronics",
    price: 549,
    store: "Example Store",
    emoji: "🔋",
    description: "Keeps your phone going through load-shedding or a long trip.",
    link: "https://example.com/replace-with-your-affiliate-link"
  },
  {
    id: 7,
    name: "Rechargeable LED Lantern",
    category: "Home",
    price: 299,
    store: "Example Store",
    emoji: "🏮",
    description: "Bright, rechargeable light for the home or the campsite.",
    link: "https://example.com/replace-with-your-affiliate-link"
  },
  {
    id: 8,
    name: "Insulated Steel Water Bottle",
    category: "Home",
    price: 249,
    store: "Example Store",
    emoji: "🥤",
    description: "Keeps drinks cold for hours in the Namibian heat.",
    link: "https://example.com/replace-with-your-affiliate-link"
  },
  {
    id: 9,
    name: "Beginner Hiking Daypack",
    category: "Other",
    price: 699,
    store: "Example Store",
    emoji: "🎒",
    description: "A 25-litre pack for day trips and dune walks.",
    link: "https://example.com/replace-with-your-affiliate-link"
  },
  {
    id: 10,
    name: "Polarised Sunglasses",
    category: "Other",
    price: null,                          // null = no price shown
    store: "Example Store",
    emoji: "🕶️",
    description: "UV-protective lenses for bright, sunny days.",
    link: "https://example.com/replace-with-your-affiliate-link"
  }
];
