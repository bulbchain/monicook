import { useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { allProducts, biscuits, flavors } from "../../data/flavors";
import ShopFlavorCard from "../shop/ShopFlavorCard";
import { CookieSketch } from "../CookieSketches";

const BISCUIT_CATEGORIES = ["All", "Millet Biscuits", "Maida Biscuits"];
const COOKIE_CATEGORIES = [
  "All",
  "Millet",
  "Chocolate",
  "Stuffed",
  "Nutty",
  "Classic",
  "Spiced",
];
const ALL_CATEGORIES = [
  "All",
  "Millet Biscuits",
  "Maida Biscuits",
  "Millet",
  "Chocolate",
  "Stuffed",
  "Nutty",
  "Classic",
  "Spiced",
];

const TYPE_TABS = [
  { id: "biscuit", label: "Biscuits", count: biscuits.length },
  { id: "cookie", label: "Cookies", count: flavors.length },
  { id: "all", label: "All Treats", count: allProducts.length },
];

export default function Flavors({ defaultType = "all" }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState("");
  const [egglessOnly, setEgglessOnly] = useState(false);
  const [nutFreeOnly, setNutFreeOnly] = useState(false);
  const [sortBy, setSortBy] = useState("featured");

  const paramType = searchParams.get("type");
  const productType =
    paramType === "biscuit" || paramType === "cookie" || paramType === "all"
      ? paramType
      : defaultType;

  const categories =
    productType === "biscuit"
      ? BISCUIT_CATEGORIES
      : productType === "cookie"
        ? COOKIE_CATEGORIES
        : ALL_CATEGORIES;

  const paramCategory = searchParams.get("category");
  const selected =
    paramCategory && categories.includes(paramCategory) ? paramCategory : "All";

  const handleTypeChange = (nextType) => {
    const next = new URLSearchParams();
    if (nextType !== defaultType) {
      next.set("type", nextType);
    }
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (cat) => {
    const next = new URLSearchParams();
    if (productType !== defaultType) {
      next.set("type", productType);
    }
    if (cat !== "All") {
      next.set("category", cat);
    }
    setSearchParams(next, { replace: true });
  };

  const visible = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = allProducts.filter((item) => {
      if (productType !== "all" && item.productType !== productType) return false;
      if (selected !== "All" && item.category !== selected) return false;
      if (egglessOnly && !item.eggless) return false;
      if (nutFreeOnly && !item.nutFree) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.description.toLowerCase().includes(q) &&
        !item.category.toLowerCase().includes(q) &&
        !(item.base && item.base.toLowerCase().includes(q))
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [productType, selected, search, egglessOnly, nutFreeOnly, sortBy]);

  const heading =
    productType === "biscuit" ? (
      <>
        Our Healthy <span className="text-[#F97316]">Biscuits</span>
      </>
    ) : productType === "cookie" ? (
      <>
        Choose Your <span className="text-[#F97316]">Cookie</span>
      </>
    ) : (
      <>
        Biscuits &amp; <span className="text-[#F97316]">Cookies</span>
      </>
    );

  const subtitle =
    productType === "biscuit"
      ? "Crisp small-batch Millet & Maida bakery biscuits—perfect for chai time, snack boxes, and wholesome everyday cravings."
      : productType === "cookie"
        ? "Small-batch thick cookies baked daily with toasted brown butter, Belgian chocolate chunks, and gooey molten cores."
        : "Browse all 17 crisp healthy biscuits and 16 thick giant cookies baked fresh after you order.";

  return (
    <main className="min-h-screen bg-[#FFF8EB]">
      <section className="mx-auto max-w-6xl px-4 pt-24 text-center sm:px-6">
        <div className="flex items-center justify-center gap-3">
          <CookieSketch className="h-12 w-12 shrink-0 sm:h-14 sm:w-14" />
          <h1 className="cartoon-title text-[2.2rem] leading-[0.95] sm:text-[3.4rem] lg:text-[4rem]">
            {heading}
          </h1>
        </div>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[#5E4B3E] sm:text-lg">
          {subtitle} Or{" "}
          <Link
            to="/box-builder"
            className="font-bold text-[#F97316] underline underline-offset-4 hover:text-[#3A2418]"
          >
            build a custom box
          </Link>{" "}
          to save up to 20%.
        </p>

        {/* Product Type Toggle */}
        <div className="mt-7 inline-flex flex-wrap justify-center gap-2 rounded-full border-[2.5px] border-[#3A2418] bg-white p-1.5 shadow-[4px_4px_0_#3A2418]">
          {TYPE_TABS.map((tab) => {
            const active = productType === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTypeChange(tab.id)}
                className={`whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition sm:px-5 sm:text-sm ${
                  active
                    ? "bg-[#3A2418] text-[#FFF8EB]"
                    : "text-[#3A2418] hover:bg-[#FACC15]"
                }`}
              >
                {tab.label} ({tab.count})
              </button>
            );
          })}
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-5 flex flex-wrap justify-center gap-2.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => handleCategoryChange(cat)}
              className={`whitespace-nowrap rounded-full border-[2.5px] border-[#3A2418] px-4 py-2 text-xs font-bold transition hover:-translate-y-0.5 sm:text-sm ${
                selected === cat
                  ? "bg-[#F97316] text-white shadow-[3px_3px_0_#3A2418]"
                  : "bg-white text-[#3A2418] hover:bg-[#FACC15]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search, Dietary & Sort Toolbar */}
        <div className="mx-auto mt-7 flex max-w-4xl flex-col gap-3 rounded-2xl border-[2.5px] border-[#3A2418] bg-white p-3 shadow-[4px_4px_0_#3A2418] sm:flex-row sm:items-center">
          <div className="flex flex-1 items-center gap-2.5 rounded-xl bg-[#FFF8EB] px-3 py-2">
            <Search size={17} className="shrink-0 text-[#6B5A4D]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                productType === "biscuit"
                  ? "Search nankhatai, cumin, ragi, cranberry..."
                  : "Search biscuits or cookies..."
              }
              className="w-full bg-transparent text-sm font-medium text-[#2D1C14] outline-none placeholder:text-[#8E7A6B]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setEgglessOnly((v) => !v)}
              className={`whitespace-nowrap rounded-full border-2 border-[#3A2418] px-3 py-1.5 text-xs font-bold transition ${
                egglessOnly
                  ? "bg-[#3A2418] text-white"
                  : "bg-[#FFF8EB] text-[#3A2418] hover:bg-[#FACC15]"
              }`}
            >
              Eggless
            </button>

            <button
              type="button"
              onClick={() => setNutFreeOnly((v) => !v)}
              className={`whitespace-nowrap rounded-full border-2 border-[#3A2418] px-3 py-1.5 text-xs font-bold transition ${
                nutFreeOnly
                  ? "bg-[#3A2418] text-white"
                  : "bg-[#FFF8EB] text-[#3A2418] hover:bg-[#FACC15]"
              }`}
            >
              Nut-Free
            </button>

            <label className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#3A2418] bg-[#FFF8EB] px-3 py-1.5 text-xs font-bold text-[#3A2418]">
              <SlidersHorizontal size={13} />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort products"
                className="bg-transparent outline-none"
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </label>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-12 max-w-7xl px-4 pb-20 sm:px-6 lg:pb-24">
        {visible.length === 0 ? (
          <div className="mx-auto max-w-md rounded-[24px] border-[3px] border-[#3A2418] bg-white p-8 text-center shadow-[5px_5px_0_#3A2418]">
            <p className="text-lg font-bold text-[#2D1C14]">No matching treats</p>
            <p className="mt-1 text-sm text-[#6B5A4D]">
              Try clearing your filters or searching for another variety.
            </p>
            <button
              type="button"
              onClick={() => {
                handleCategoryChange("All");
                setSearch("");
                setEgglessOnly(false);
                setNutFreeOnly(false);
              }}
              className="mt-5 rounded-full border-2 border-[#3A2418] bg-[#FACC15] px-5 py-2 text-sm font-bold text-[#3A2418]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-3">
            {visible.map((item) => (
              <ShopFlavorCard key={item.id} flavor={item} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
