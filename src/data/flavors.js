import heroCookieStack from "../assets/images/hero_cookie_stack_1798468831431.jpg";
import chocChunkImg from "../assets/images/bitten-cookie.png";
import espressoMochaImg from "../assets/images/cookie_choc_chunk_1798468832112.jpg";
import redVelvetImg from "../assets/images/cookie_red_velvet_1798468833207.jpg";
import matchaPistachioImg from "../assets/images/cookie_matcha_pistachio_1798468833255.jpg";
import biscoffCaramelImg from "../assets/images/cookie_biscoff_caramel_1798468834347.jpg";
import bakeryLifestyleImg from "../assets/images/cookie_lifestyle_editorial_1798468833893.jpg";
import ragiChocImg from "../assets/images/cookie_ragi_choc_1798470107274.jpg";
import jowarAlmondImg from "../assets/images/cookie_jowar_almond_1798470107732.jpg";
import heroPullCookieStack from "../assets/images/hero_pull_cookie_stack_1798484111098.jpg";
import doubleFudgeImg from "../assets/images/cookie_double_fudge_1798565453684.jpg";
import honeyOatImg from "../assets/images/cookie_honey_oat_1798565455303.jpg";
import bajraSesameImg from "../assets/images/cookie_bajra_sesame_1798565454394.jpg";
import ragiOatSeedImg from "../assets/images/cookie_ragi_oat_seed_1798565455737.jpg";
import hazelnutStuffedImg from "../assets/images/cookie_hazelnut_stuffed_1798565455299.jpg";
import pbCrunchImg from "../assets/images/cookie_pb_crunch_1798565455355.jpg";

export const WHATSAPP_NUMBER = "918643018008";

export const FREE_SHIPPING_THRESHOLD = 999;
export const SHIPPING_FEE = 99;
export const TAX_RATE = 0.05;

export function calculateOrderTotals(subtotal, hasItems) {
  const shipping = !hasItems || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const tax = subtotal * TAX_RATE;
  const total = subtotal + shipping + tax;
  return { shipping, remainingForFree, progressPct, tax, total };
}

export const HERO_MEDIA = {
  stack: heroCookieStack,
  pullStack: heroPullCookieStack,
  lifestyle: bakeryLifestyleImg,
};

export const BOX_OPTIONS = [
  { id: "box-4", label: "Box of 4", count: 4, discount: 0.1, tagline: "Sweet Taster" },
  { id: "box-6", label: "Box of 6", count: 6, discount: 0.15, tagline: "Most Popular" },
  { id: "box-12", label: "Party Box of 12", count: 12, discount: 0.2, tagline: "Best Value" },
];

export const STORE_LOCATIONS = [
  {
    name: "Bandra Bakehouse (Flagship)",
    address: "14 Chapel Road, Bandra West, Mumbai 400050",
    hours: "Daily · 9:00 AM – 10:30 PM",
    freshDrop: "Warm tray pulls every 45 mins",
  },
  {
    name: "Indiranagar Cookie Bar",
    address: "82 12th Main Road, Indiranagar, Bengaluru 560038",
    hours: "Daily · 10:00 AM – 11:00 PM",
    freshDrop: "Late-night warm batch at 9:00 PM",
  },
  {
    name: "Khan Market Window",
    address: "Shop 39B, Middle Lane, New Delhi 110003",
    hours: "Tue – Sun · 11:00 AM – 9:30 PM",
    freshDrop: "Walk-up warm box pickup",
  },
];

export const flavors = [
  {
    id: 1,
    slug: "sea-salt-choc-chunk",
    name: "Sea Salt Chonk",
    price: 179,
    image: chocChunkImg,
    description:
      "48-hour fermented brown butter dough folded with 70% dark Belgian chocolate puddles and flaky Maldon sea salt.",
    category: "Chocolate",
    color: "#FFE2B5",
    badge: "Best Seller",
    size: "125g Giant Cookie",
    eggless: true,
    nutFree: true,
    chewiness: 5,
    sweetness: 3,
    allergens: "Wheat, Dairy, Soy",
    reheatTip: "Warm in an oven or air fryer at 170°C for 3 minutes for melted chocolate pulls.",
  },
  {
    id: 2,
    slug: "red-velvet-cream-cheese",
    name: "Red Velvet Melt",
    price: 199,
    image: redVelvetImg,
    description:
      "Velvety cocoa-crimson cookie stuffed with tangy whipped cream cheese frosting and creamy white chocolate chunks.",
    category: "Stuffed",
    color: "#FFD6E7",
    badge: "Popular",
    size: "130g Stuffed Cookie",
    eggless: true,
    nutFree: true,
    chewiness: 4,
    sweetness: 4,
    allergens: "Wheat, Dairy",
    reheatTip: "Enjoy slightly chilled for a cheesecake bite, or warm for 2 minutes for a soft center.",
  },
  {
    id: 3,
    slug: "pistachio-matcha-swirl",
    name: "Pistachio Matcha",
    price: 219,
    image: matchaPistachioImg,
    description:
      "Ceremonial Uji matcha ribboned through golden vanilla dough with roasted Iranian pistachios and white chocolate.",
    category: "Nutty",
    color: "#DCF5D5",
    badge: "Chef's Pick",
    size: "130g Giant Cookie",
    eggless: true,
    nutFree: false,
    chewiness: 4,
    sweetness: 3,
    allergens: "Wheat, Dairy, Pistachio",
    reheatTip: "Best at room temperature or warmed for 90 seconds to awaken the roasted pistachio aroma.",
  },
  {
    id: 4,
    slug: "biscoff-caramel-core",
    name: "Biscoff Caramel",
    price: 209,
    image: biscoffCaramelImg,
    description:
      "Caramelized spiced biscuit dough stuffed with molten cookie butter, finished with salted amber caramel and biscuit crunch.",
    category: "Spiced",
    color: "#FFE8C2",
    badge: "Trending",
    size: "135g Stuffed Cookie",
    eggless: true,
    nutFree: true,
    chewiness: 5,
    sweetness: 4,
    allergens: "Wheat, Dairy, Soy",
    reheatTip: "Warm for 3 minutes until the Biscoff caramel core oozes right when you break it open.",
  },
  {
    id: 5,
    slug: "midnight-double-fudge",
    name: "Double Fudge Melt",
    price: 189,
    image: doubleFudgeImg,
    description:
      "Rich Dutch-process cocoa cookie with dark and milk chocolate chunks that stay fudge-soft right to the center.",
    category: "Chocolate",
    color: "#FFD54A",
    badge: "Best Seller",
    size: "125g Giant Cookie",
    eggless: true,
    nutFree: true,
    chewiness: 5,
    sweetness: 4,
    allergens: "Wheat, Dairy, Soy",
    reheatTip: "Pair warm with a scoop of vanilla ice cream or cold milk.",
  },
  {
    id: 6,
    slug: "honey-oat-crunch",
    name: "Honey Oat Chonk",
    price: 169,
    image: honeyOatImg,
    description:
      "Toasted rolled oats, wildflower honey glaze, brown butter crisp edges, and chewy golden caramelized center.",
    category: "Classic",
    color: "#FDE68A",
    badge: "New",
    size: "120g Giant Cookie",
    eggless: true,
    nutFree: true,
    chewiness: 4,
    sweetness: 3,
    allergens: "Wheat, Oats, Dairy",
    reheatTip: "Toast lightly for 2 minutes to bring back the fresh-from-the-rack oat crispness.",
  },
  {
    id: 7,
    slug: "espresso-mocha-chunk",
    name: "Espresso Mocha",
    price: 199,
    image: espressoMochaImg,
    description:
      "Cold-brew espresso infused butter dough studded with bittersweet espresso chips and dark cocoa nibs.",
    category: "Chocolate",
    color: "#FBCFE8",
    badge: "Limited",
    size: "125g Giant Cookie",
    eggless: false,
    nutFree: true,
    chewiness: 4,
    sweetness: 3,
    allergens: "Wheat, Dairy, Egg",
    reheatTip: "Serve warm alongside an iced latte or hot cappuccino.",
  },
  {
    id: 8,
    slug: "salted-peanut-caramel",
    name: "Honey PB Crunch",
    price: 195,
    image: pbCrunchImg,
    description:
      "House-churned roasted peanut butter dough rippled with buttery toffee shards and a pinch of flaky salt.",
    category: "Nutty",
    color: "#FED7AA",
    badge: "Popular",
    size: "130g Giant Cookie",
    eggless: true,
    nutFree: false,
    chewiness: 5,
    sweetness: 3,
    allergens: "Wheat, Dairy, Peanuts",
    reheatTip: "Warm gently for 2 minutes for melt-in-your-mouth peanut butter pockets.",
  },
  {
    id: 9,
    slug: "white-choc-cranberry",
    name: "Berry White Choc",
    price: 185,
    image: redVelvetImg,
    description:
      "Soft crimson-swirled butter cookie loaded with tart dried cranberries and caramelized ivory chocolate chunks.",
    category: "Classic",
    color: "#FCE7F3",
    badge: "New",
    size: "125g Giant Cookie",
    eggless: true,
    nutFree: true,
    chewiness: 4,
    sweetness: 4,
    allergens: "Wheat, Dairy",
    reheatTip: "Delicious straight from the tin or warmed for 90 seconds.",
  },
  {
    id: 10,
    slug: "cardamom-pistachio-rose",
    name: "Cardamom Pistachio",
    price: 229,
    image: matchaPistachioImg,
    description:
      "Fragrant green cardamom dough topped with crushed pistachios, crisp edges, and delicate white chocolate melt.",
    category: "Spiced",
    color: "#BBF7D0",
    badge: "Festive",
    size: "130g Giant Cookie",
    eggless: true,
    nutFree: false,
    chewiness: 4,
    sweetness: 3,
    allergens: "Wheat, Dairy, Pistachio",
    reheatTip: "Ideal with hot masala chai or afternoon tea.",
  },
  {
    id: 11,
    slug: "brown-butter-vanilla",
    name: "Brown Butter Classic",
    price: 159,
    image: heroCookieStack,
    description:
      "Madagascar vanilla bean paired with deeply nutty toasted brown butter and delicate golden sugar crunch.",
    category: "Classic",
    color: "#FEF08A",
    badge: "Classic",
    size: "120g Giant Cookie",
    eggless: true,
    nutFree: true,
    chewiness: 4,
    sweetness: 3,
    allergens: "Wheat, Dairy",
    reheatTip: "Warm for 2 minutes to unleash the caramelized vanilla butter aroma.",
  },
  {
    id: 12,
    slug: "nutella-stuffed-velvet",
    name: "Hazelnut Stuffed",
    price: 219,
    image: hazelnutStuffedImg,
    description:
      "Tender cocoa-kissed velvet shell packed generously with a molten roasted hazelnut chocolate core.",
    category: "Stuffed",
    color: "#E9D5FF",
    badge: "Best Seller",
    size: "135g Stuffed Cookie",
    eggless: true,
    nutFree: false,
    chewiness: 5,
    sweetness: 5,
    allergens: "Wheat, Dairy, Hazelnut",
    reheatTip: "Break in half straight from the oven at 165°C after 3 minutes for the ultimate pull.",
  },
  {
    id: 13,
    slug: "ragi-dark-choc-jaggery",
    name: "Ragi Dark Choc",
    price: 189,
    image: ragiChocImg,
    description:
      "Stone-ground finger millet (ragi) cookie sweetened with organic palm jaggery, rich cacao, and 70% dark chocolate chunks.",
    category: "Millet",
    color: "#F2DEC4",
    badge: "No Refined Sugar",
    size: "120g Wholesome Cookie",
    grainNote: "Ragi · Jaggery",
    eggless: true,
    nutFree: true,
    chewiness: 4,
    sweetness: 2,
    allergens: "Dairy, Soy",
    reheatTip: "Warm gently for 2 minutes to bring out the roasted ragi and melted dark chocolate.",
  },
  {
    id: 14,
    slug: "jowar-almond-cardamom",
    name: "Jowar Almond",
    price: 195,
    image: jowarAlmondImg,
    description:
      "Nutty golden sorghum (jowar) flour cookie studded with sliced toasted almonds, white sesame, and freshly crushed green cardamom.",
    category: "Millet",
    color: "#EFE7D2",
    badge: "Baked to Order",
    size: "120g Wholesome Cookie",
    grainNote: "Jowar · Almond",
    eggless: true,
    nutFree: false,
    chewiness: 3,
    sweetness: 2,
    allergens: "Dairy, Almonds, Sesame",
    reheatTip: "Wonderful crisp straight from the box with hot chai or black coffee.",
  },
  {
    id: 15,
    slug: "bajra-honey-sesame",
    name: "Bajra Honey Sesame",
    price: 179,
    image: bajraSesameImg,
    description:
      "Earthy pearl millet (bajra) baked fresh after you order with raw wildflower honey, toasted sesame seeds, and real cultured butter.",
    category: "Millet",
    color: "#F6E2A8",
    badge: "Freshly Baked",
    size: "120g Wholesome Cookie",
    grainNote: "Bajra · Wild Honey",
    eggless: true,
    nutFree: true,
    chewiness: 3,
    sweetness: 3,
    allergens: "Dairy, Sesame",
    reheatTip: "Toast lightly for 90 seconds to awaken the nutty sesame and honey glaze.",
  },
  {
    id: 16,
    slug: "ragi-oats-seed-crunch",
    name: "Ragi Oat Seed",
    price: 199,
    image: ragiOatSeedImg,
    description:
      "Hearty ragi and rolled oats folded with roasted flax, pumpkin seeds, dark cocoa nibs, and jaggery—zero artificial flavors.",
    category: "Millet",
    color: "#DCF5D5",
    badge: "High Fiber",
    size: "125g Wholesome Cookie",
    grainNote: "Ragi · Oats & Seeds",
    eggless: true,
    nutFree: true,
    chewiness: 4,
    sweetness: 2,
    allergens: "Oats, Dairy",
    reheatTip: "Great as a morning coffee companion or pre-workout wholesome bite.",
  },
];

export function getFlavorBySlug(slug) {
  return flavors.find((f) => f.slug === slug);
}

export function getRelatedFlavors(currentId, limit = 4) {
  const current = flavors.find((f) => f.id === currentId);
  if (!current) return flavors.slice(0, limit);

  const sameCategory = flavors.filter(
    (f) => f.category === current.category && f.id !== currentId
  );
  const rest = flavors.filter(
    (f) => f.category !== current.category && f.id !== currentId
  );

  return [...sameCategory, ...rest].slice(0, limit);
}
