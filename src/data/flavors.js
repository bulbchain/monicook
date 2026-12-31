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
import biscuitNankhataiImg from "../assets/images/biscuit_nankhatai_1798731690760.jpg";
import biscuitTuttiFruityImg from "../assets/images/biscuit_tutti_fruity_1798731692178.jpg";
import biscuitCuminImg from "../assets/images/biscuit_cumin_jeera_1798731690151.jpg";
import biscuitChocoButterImg from "../assets/images/biscuit_choco_butter_1798731693379.jpg";
import biscuitRagiNankhataiImg from "../assets/images/biscuit_ragi_nankhatai_1798731692303.jpg";
import biscuitJowarCranberryImg from "../assets/images/biscuit_jowar_cranberry_1798731692798.jpg";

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
].map((item) => ({ ...item, productType: "cookie" }));

export const biscuits = [
  // Maida Based Biscuits (10)
  {
    id: 101,
    productType: "biscuit",
    base: "Maida",
    slug: "nankhatai-biscuit",
    name: "Nankhatai",
    price: 219,
    image: biscuitNankhataiImg,
    description:
      "Classic melt-in-the-mouth cardamom shortbread biscuits baked golden with clarified ghee, subtle nutmeg, and crushed pistachio slivers.",
    category: "Maida Biscuits",
    color: "#FDEFC8",
    badge: "Best Seller",
    size: "250g Box",
    eggless: true,
    nutFree: false,
    crispness: 4,
    chewiness: 4,
    sweetness: 3,
    allergens: "Wheat, Dairy, Pistachio",
    reheatTip: "Serve crisp at room temperature alongside hot masala chai or filter coffee.",
  },
  {
    id: 102,
    productType: "biscuit",
    base: "Maida",
    slug: "tutti-fruity-biscuit",
    name: "Tutti Fruity",
    price: 229,
    image: biscuitTuttiFruityImg,
    description:
      "Bakery-style square butter biscuits studded generously with jewel-toned candied papaya bits and a warm hint of vanilla custard.",
    category: "Maida Biscuits",
    color: "#FFE3D8",
    badge: "Popular",
    size: "250g Box",
    eggless: true,
    nutFree: true,
    crispness: 5,
    chewiness: 5,
    sweetness: 4,
    allergens: "Wheat, Dairy",
    reheatTip: "Keep sealed in the box to enjoy that nostalgic crunchy bakery snap for days.",
  },
  {
    id: 103,
    productType: "biscuit",
    base: "Maida",
    slug: "cumin-jeera-biscuit",
    name: "Cumin",
    price: 199,
    image: biscuitCuminImg,
    description:
      "Savory-sweet golden tea biscuits flecked with dry-roasted whole cumin (jeera) seeds, flaky sea salt, and cultured butter.",
    category: "Maida Biscuits",
    color: "#FBF0BE",
    badge: "Chai Favorite",
    size: "250g Box",
    eggless: true,
    nutFree: true,
    crispness: 5,
    chewiness: 5,
    sweetness: 2,
    allergens: "Wheat, Dairy",
    reheatTip: "A must-have evening companion for ginger chai or spiced black tea.",
  },
  {
    id: 104,
    productType: "biscuit",
    base: "Maida",
    slug: "choco-filled-butter-biscuit",
    name: "Choco Filled Butter",
    price: 259,
    image: biscuitChocoButterImg,
    description:
      "Tender, flaky butter biscuit shells baked around a smooth, rich dark chocolate ganache center that melts gently on the tongue.",
    category: "Maida Biscuits",
    color: "#FFE4C4",
    badge: "Kids' Pick",
    size: "250g Box",
    eggless: true,
    nutFree: true,
    crispness: 4,
    chewiness: 4,
    sweetness: 4,
    allergens: "Wheat, Dairy, Soy",
    reheatTip: "Warm for 10 seconds or dunk straight into cold milk for a silky chocolate bite.",
  },
  {
    id: 105,
    productType: "biscuit",
    base: "Maida",
    slug: "coconut-crunch-biscuit",
    name: "Coconut",
    price: 215,
    image: honeyOatImg,
    description:
      "Fragrant desiccated coconut folded into golden butter dough for caramelized, lace-crisp edges and a delicately sweet aroma.",
    category: "Maida Biscuits",
    color: "#FFF0C2",
    badge: "Classic",
    size: "250g Box",
    eggless: true,
    nutFree: true,
    crispness: 5,
    chewiness: 5,
    sweetness: 3,
    allergens: "Wheat, Dairy, Coconut",
    reheatTip: "Pairs beautifully with afternoon tea or served as a light crunch over ice cream.",
  },
  {
    id: 106,
    productType: "biscuit",
    base: "Maida",
    slug: "namkeen-orange-biscuit",
    name: "Namkeen Orange",
    price: 219,
    image: pbCrunchImg,
    description:
      "Playful sweet-and-salty crisp biscuits brightened with fresh grated orange zest, warm spice, and a clean pinch of roasted salt.",
    category: "Maida Biscuits",
    color: "#FED7AA",
    badge: "Zesty Pick",
    size: "250g Box",
    eggless: true,
    nutFree: true,
    crispness: 5,
    chewiness: 5,
    sweetness: 2,
    allergens: "Wheat, Dairy",
    reheatTip: "Crisp straight from the box—especially refreshing with lemon or Earl Grey tea.",
  },
  {
    id: 107,
    productType: "biscuit",
    base: "Maida",
    slug: "italian-slice-biscuit",
    name: "Italian Slice",
    price: 239,
    image: redVelvetImg,
    description:
      "Twice-baked deli-style sliced biscuits with a delicate buttery crumb, lightly toasted edges, and subtle vanilla-cocoa notes.",
    category: "Maida Biscuits",
    color: "#FFE0EB",
    badge: "Bakery Classic",
    size: "250g Box",
    eggless: true,
    nutFree: true,
    crispness: 5,
    chewiness: 5,
    sweetness: 3,
    allergens: "Wheat, Dairy",
    reheatTip: "Ideal for dunking into cappuccino, espresso, or warm cocoa without crumbling.",
  },
  {
    id: 108,
    productType: "biscuit",
    base: "Maida",
    slug: "brownie-biscuit",
    name: "Brownie",
    price: 249,
    image: doubleFudgeImg,
    description:
      "Deep Dutch-cocoa brownie-style biscuits baked to a crisp snap outside with intense fudgy chocolate flavor in every bite.",
    category: "Maida Biscuits",
    color: "#F6D8B8",
    badge: "Trending",
    size: "250g Box",
    eggless: true,
    nutFree: true,
    crispness: 4,
    chewiness: 4,
    sweetness: 4,
    allergens: "Wheat, Dairy, Soy",
    reheatTip: "Enjoy crisp right out of the box or crumble over warm milk and vanilla gelato.",
  },
  {
    id: 109,
    productType: "biscuit",
    base: "Maida",
    slug: "pista-maida-biscuit",
    name: "Pista",
    price: 269,
    image: matchaPistachioImg,
    description:
      "Buttery saffron-and-cardamom bakery biscuits generously topped with toasted green pistachio flakes for a royal crunch.",
    category: "Maida Biscuits",
    color: "#DCF5D5",
    badge: "Festive",
    size: "250g Box",
    eggless: true,
    nutFree: false,
    crispness: 4,
    chewiness: 4,
    sweetness: 3,
    allergens: "Wheat, Dairy, Pistachio",
    reheatTip: "A crowd-pleasing gift box biscuit—pair with saffron chai or evening coffee.",
  },
  {
    id: 110,
    productType: "biscuit",
    base: "Maida",
    slug: "osmania-classic-biscuit",
    name: "Osmania",
    price: 219,
    image: biscoffCaramelImg,
    description:
      "Iconic Hyderabadi-inspired golden biscuits balancing rich salted butter sweetness with a soft-crisp, tea-dunking crumb.",
    category: "Maida Biscuits",
    color: "#FFE8C2",
    badge: "Classic",
    size: "250g Box",
    eggless: true,
    nutFree: true,
    crispness: 4,
    chewiness: 4,
    sweetness: 2,
    allergens: "Wheat, Dairy",
    reheatTip: "Dip briefly in steaming Irani chai for that signature sweet-and-salty melt.",
  },

  // Millet Based Biscuits (7)
  {
    id: 111,
    productType: "biscuit",
    base: "Millet",
    slug: "millet-almond-biscuit",
    name: "Almond",
    price: 269,
    image: jowarAlmondImg,
    description:
      "Wholesome multi-millet flour biscuits packed with crunchy roasted almond slices, cardamom, and light unrefined sweetness.",
    category: "Millet Biscuits",
    color: "#EFE7D2",
    badge: "Wholesome",
    size: "250g Box",
    grainNote: "Millet · Almond",
    eggless: true,
    nutFree: false,
    crispness: 4,
    chewiness: 4,
    sweetness: 2,
    allergens: "Dairy, Almonds",
    reheatTip: "Crunchy straight from the box—great as a mindful mid-morning tea snack.",
  },
  {
    id: 112,
    productType: "biscuit",
    base: "Millet",
    slug: "choco-chip-oats-millet-biscuit",
    name: "Choco Chip Oats",
    price: 259,
    image: ragiOatSeedImg,
    description:
      "High-fiber rolled oats and nutty millet flour baked golden with real dark chocolate chips—crispy, hearty, and zero nasties.",
    category: "Millet Biscuits",
    color: "#E3F3DF",
    badge: "High Fiber",
    size: "250g Box",
    grainNote: "Millet · Oats",
    eggless: true,
    nutFree: true,
    crispness: 4,
    chewiness: 4,
    sweetness: 3,
    allergens: "Oats, Dairy, Soy",
    reheatTip: "Fuel your morning coffee or pack a couple in lunchboxes for guilt-free crunch.",
  },
  {
    id: 113,
    productType: "biscuit",
    base: "Millet",
    slug: "millet-pistachio-biscuit",
    name: "Pistachios",
    price: 289,
    image: matchaPistachioImg,
    description:
      "Nutty roasted millet biscuits studded with crunchy green pistachios and green cardamom—clean ingredients with rich bakery aroma.",
    category: "Millet Biscuits",
    color: "#D3F2D0",
    badge: "Chef's Pick",
    size: "250g Box",
    grainNote: "Millet · Pistachio",
    eggless: true,
    nutFree: false,
    crispness: 4,
    chewiness: 4,
    sweetness: 2,
    allergens: "Dairy, Pistachio",
    reheatTip: "Enjoy with green tea, saffron milk, or a slow afternoon cup of chai.",
  },
  {
    id: 114,
    productType: "biscuit",
    base: "Millet",
    slug: "raagi-nankhatai-biscuit",
    name: "Raagi Nankhatai",
    price: 259,
    image: biscuitRagiNankhataiImg,
    description:
      "Stone-ground finger millet (ragi) reimagining of classic Nankhatai with fragrant ghee, cardamom, sesame, and toasted almond flakes.",
    category: "Millet Biscuits",
    color: "#EFE2CC",
    badge: "Best Seller",
    size: "250g Box",
    grainNote: "Ragi · Cardamom",
    eggless: true,
    nutFree: false,
    crispness: 4,
    chewiness: 4,
    sweetness: 2,
    allergens: "Dairy, Almonds, Sesame",
    reheatTip: "Crumbles softly on the first bite—lovely alongside warm turmeric milk or chai.",
  },
  {
    id: 115,
    productType: "biscuit",
    base: "Millet",
    slug: "raagi-choco-chip-biscuit",
    name: "Raagi Choco Chip",
    price: 265,
    image: ragiChocImg,
    description:
      "Calcium-rich ragi millet biscuits lightly sweetened with natural jaggery notes and studded with bittersweet dark chocolate chips.",
    category: "Millet Biscuits",
    color: "#F2DEC4",
    badge: "Kids' Favorite",
    size: "250g Box",
    grainNote: "Ragi · Dark Choc",
    eggless: true,
    nutFree: true,
    crispness: 4,
    chewiness: 4,
    sweetness: 3,
    allergens: "Dairy, Soy",
    reheatTip: "Tasty straight from the tin or paired with chilled milk after school.",
  },
  {
    id: 116,
    productType: "biscuit",
    base: "Millet",
    slug: "jowar-cranberry-biscuit",
    name: "Jowar Cranberry",
    price: 279,
    image: biscuitJowarCranberryImg,
    description:
      "Golden sorghum (jowar) flour biscuits dotted with tart ruby cranberries and toasted oats for a naturally bright, crunchy bite.",
    category: "Millet Biscuits",
    color: "#DFF2DC",
    badge: "New",
    size: "250g Box",
    grainNote: "Jowar · Cranberry",
    eggless: true,
    nutFree: true,
    crispness: 5,
    chewiness: 5,
    sweetness: 3,
    allergens: "Oats, Dairy",
    reheatTip: "Pair with black coffee or iced herbal tea to balance the tangy cranberries.",
  },
  {
    id: 117,
    productType: "biscuit",
    base: "Millet",
    slug: "millet-osmania-biscuit",
    name: "Osmania",
    price: 249,
    image: bajraSesameImg,
    description:
      "Our signature sweet-and-salty Osmania tea biscuit upgraded with wholesome roasted millets, toasted sesame, and real butter.",
    category: "Millet Biscuits",
    color: "#F6E2A8",
    badge: "Healthy Classic",
    size: "250g Box",
    grainNote: "Millet · Sea Salt",
    eggless: true,
    nutFree: true,
    crispness: 4,
    chewiness: 4,
    sweetness: 2,
    allergens: "Dairy, Sesame",
    reheatTip: "Perfectly sturdy for hot chai dunking with a wholesome nutty finish.",
  },
];

export const allProducts = [...biscuits, ...flavors];

export function getProductBySlug(slug) {
  return allProducts.find((item) => item.slug === slug);
}

export function getRelatedProducts(currentId, limit = 3) {
  const current = allProducts.find((item) => item.id === currentId);
  if (!current) return allProducts.slice(0, limit);

  const sameCategory = allProducts.filter(
    (item) =>
      item.productType === current.productType &&
      item.category === current.category &&
      item.id !== currentId
  );
  const sameType = allProducts.filter(
    (item) =>
      item.productType === current.productType &&
      item.category !== current.category &&
      item.id !== currentId
  );
  const rest = allProducts.filter(
    (item) => item.productType !== current.productType && item.id !== currentId
  );

  return [...sameCategory, ...sameType, ...rest].slice(0, limit);
}

export function getFlavorBySlug(slug) {
  return getProductBySlug(slug);
}

export function getRelatedFlavors(currentId, limit = 4) {
  return getRelatedProducts(currentId, limit);
}
