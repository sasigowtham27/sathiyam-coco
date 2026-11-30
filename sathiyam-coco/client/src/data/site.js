export const SITE = {
  name: "Sathiyam Coco Products",
  short: "Sathiyam",
  whatsapp: (import.meta.env.VITE_WHATSAPP_NUMBER || "919999999999").replace(/\D/g, ""),
  apiBase: import.meta.env.VITE_API_URL || "",
  email: "sathiyamcocoproducts@gmail.com", // TODO: replace
  phoneDisplay: "+91 70109 49472", // TODO: replace
  location: "12/61, Gandhi Nagar Colony, KR Thoppur, Omalur, T Konagapadi, Salem District, Tamil Nadu, India", // TODO: replace with full address
};

export const NAV = [
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#quality", label: "Quality" },
  { href: "#products", label: "Our Products", menu: true }, // opens the product list
  { href: "#blog", label: "Blog" },
  { href: "#faq", label: "FAQ" },
  { href: "#contact", label: "Contact" },
];

// Order of the groups in the "Our Products" dropdown. Items come from data/products.js.
// Order of items inside the dropdown (slugs from data/products.js)
export const PRODUCT_ORDER = ["coco-peat-blocks", "mini-blocks", "coir-pots-discs", "low-ec-coco-peat", "high-ec-coco-peat", "bulk-bales", "fine-powder", "coco-grow-bags", "coir-fibre", "coco-husk-chips"];
export const PRODUCT_GROUPS = ["Coco pith", "Grow bags", "Coir & husk"];

// Opens a product's details pop-up from anywhere (used by the dropdown menu).
export function openProduct(slug) {
  document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  window.dispatchEvent(new CustomEvent("open-product", { detail: slug }));
}

export const STATS = [
  { value: "100%", label: "Natural & biodegradable" },
  { value: "6+", label: "Product lines" },
  { value: "Bulk", label: "Container & pallet loads" },
  { value: "Custom", label: "Sizes, EC & packing" },
];

export const WHY = [
  { icon: "drop", title: "Superior water retention", text: "Coco peat holds many times its weight in water while staying airy, so roots drink freely and never drown." },
  { icon: "leaf", title: "Renewable by nature", text: "Made from coconut husk, an agricultural by-product. No peat-bog mining, fully biodegradable." },
  { icon: "flask", title: "Washed & buffered", text: "Salt levels are controlled through washing, and buffered grades are available for sensitive crops." },
  { icon: "box", title: "Compact to ship", text: "Compressed blocks cut freight volume dramatically and expand on site with plain water." },
  { icon: "ruler", title: "Made to your spec", text: "Choose EC level, block weight, fibre-to-chip ratio, bag size and branding for your market." },
  { icon: "shield", title: "Consistent quality", text: "Sorted, screened and checked batch by batch so every pallet matches the last." },
];

// TODO: confirm each line below matches what you really do before going live.
export const QUALITY = [
  { icon: "flask", title: "Washed & buffered", text: "Pith is washed to bring salts down and buffered so it is balanced for your crop." },
  { icon: "drop", title: "EC & pH checked", text: "Batches are tested for EC and pH so the grade you order is the grade you receive." },
  { icon: "ruler", title: "Screened & graded", text: "Screened for a consistent texture, with the fibre-to-pith ratio set to your spec." },
  { icon: "box", title: "Moisture controlled", text: "Dried to a controlled moisture level so blocks stay light to ship and store well." },
];

export const QUALITY_SPECS = [
  { label: "pH", value: "5.5 – 6.8" },
  { label: "EC", value: "< 0.5 – 1.0" },
  { label: "Moisture", value: "15 – 20% max" },
  { label: "Packing", value: "Pallet / container" },
];

export const SPEC_PANELS = [
  { title: "Blocks", rows: [["Size", "30 × 30 × 12–15 cm"], ["Weight", "5 kg (also 1 and 2 kg)"], ["Expands to", "70–80 L"], ["EC / pH", "< 0.5–1.0 / 5.5–6.8"], ["Pallet", "approx. 200 blocks"]] },
  { title: "Briquettes & bales", rows: [["Briquette", "20 × 10 × 5 cm, 650 g"], ["Bale", "60 × 40 × 30 cm, 25 kg"], ["Expands to", "8–9 L per briquette"], ["EC / pH", "< 0.5–1.0 / 5.5–6.8"], ["Pallet", "20–40 bales"]] },
  { title: "Grow bags", rows: [["Size", "100 × 15 × 10 or 100 × 20 × 15 cm"], ["Weight", "1–2.5 kg dry"], ["Expands to", "15–30 L"], ["EC / pH", "< 0.5–1.0 / 5.5–6.8"], ["Bundle", "10–20 bags"]] },
];

export const SPEC_STATS = [
  { v: "15–20%", l: "max moisture" },
  { v: "15–17 L", l: "per 1 kg pith" },
  { v: "70:30", l: "or 80:20 pith to chips" },
  { v: "20–22 t", l: "per 40 ft container" },
];

export const BLOG = [
  {
    tag: "How-to",
    title: "How to hydrate a coco peat block",
    excerpt: "Three simple steps to turn a hard compressed block into loose, ready-to-use growing medium.",
    body: [
      "Place the block in a clean tub or bag with room to expand, as it swells to many times its dry size.",
      "Add clean water slowly and let the block soak until it has fully expanded and crumbles easily.",
      "Fluff it by hand to loosen it, drain any excess water, and it is ready for pots, trays or grow bags.",
    ],
  },
  {
    tag: "Guide",
    title: "Low-EC or standard coco peat: which do you need?",
    excerpt: "EC measures the salts in the medium. Here is when the extra washing really matters.",
    body: [
      "Raw coco pith can hold salts from the husk. Washing lowers the EC, and buffering balances what is left.",
      "Seedlings, hydroponics and sensitive crops do best on low-EC grades. Hardy crops and general potting mixes are often fine with standard grades.",
      "If you are unsure, tell us your crop and system and we will suggest a grade.",
    ],
  },
  {
    tag: "Guide",
    title: "Coco peat vs soil for container growing",
    excerpt: "Why many growers move to coco peat for pots, bags and greenhouses.",
    body: [
      "Coco peat holds water yet stays airy, so roots get moisture and oxygen together.",
      "It is light to carry, clean to handle and is made from a renewable by-product of coconut farming.",
      "It has little natural nutrition, so plan to feed your crop through fertiliser or fertigation.",
    ],
  },
];

export const FAQ = [
  { q: "What is coco peat?", a: "Coco peat, also called coir pith, is the fine, spongy material left after the long fibre is taken from coconut husk. It holds water, stays airy and is a renewable alternative to peat moss." },
  { q: "What does EC mean and why does it matter?", a: "EC measures the salt level in the medium. High EC can stress seedlings, so washed low-EC grades are preferred for nurseries, hydroponics and sensitive crops." },
  { q: "How do I use a compressed block?", a: "Soak it in clean water until it has fully expanded, then fluff it by hand and drain any excess water. It is then ready for pots, trays or grow bags." },
  { q: "Can you make a custom size, EC level or packing?", a: "Yes. Tell us the product, quantity and where it is going, and we will confirm what is possible, including block weight, EC level, bag size and packing." },
  { q: "Do you supply in bulk or for export?", a: "Yes, we supply pallet and container loads. Share the quantity and destination on WhatsApp or the contact form and we will send a quote." },
  { q: "Can coco peat be reused?", a: "Often, yes. When it has stayed clean and disease-free it can serve more than one crop cycle if you flush it with clean water between cycles." },
];

export const PROCESS = [
  { step: "01", title: "Husk sourcing", text: "Mature coconut husks are collected from partner farms and sorted for quality." },
  { step: "02", title: "Fibre extraction", text: "Husks are defibred; long fibre is separated from the fine pith and chips." },
  { step: "03", title: "Washing & buffering", text: "Pith is washed to lower salts, then buffered and matured to your EC target." },
  { step: "04", title: "Drying & screening", text: "Sun and mechanical drying, followed by screening for consistent texture." },
  { step: "05", title: "Compression & packing", text: "Pressed into blocks or bales, wrapped and palletised for export." },
];

export const USES = [
  { title: "Hydroponics & greenhouses", text: "Tomato, cucumber, capsicum and strawberry on grow bags and slabs." },
  { title: "Nurseries & propagation", text: "Seedling trays, cuttings and tissue-culture hardening." },
  { title: "Landscaping & gardens", text: "Soil conditioning, potting mixes and lawn renovation." },
  { title: "Mushroom & specialty", text: "Casing material and orchid media." },
  { title: "Erosion control", text: "Coir fibre rolls, mats and geotextiles for slopes and riverbanks." },
  { title: "Industry", text: "Mattress, upholstery, brushes and rope from sorted coir fibre." },
];

export const WA_QUICK = [
  "Coco peat blocks",
  "Low EC coco peat",
  "Grow bags",
  "Coir fibre",
  "Bulk / export quote",
];

export function waLink(message) {
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${SITE.whatsapp}${text}`;
}
