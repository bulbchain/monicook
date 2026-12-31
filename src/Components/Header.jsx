import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  Search,
  ChevronDown,
  ChevronRight,
  Menu,
  X,
  ShoppingBag,
} from "lucide-react";
import {
  allProducts,
  biscuits as biscuitList,
  flavors as flavorList,
} from "../data/flavors";

export default function Header() {
  const [hovered, setHovered] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileDropdown, setMobileDropdown] = useState(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const { count } = useCart();

  const featuredBiscuits = [
    biscuitList.find((b) => b.id === 101),
    biscuitList.find((b) => b.id === 114),
    biscuitList.find((b) => b.id === 102),
    biscuitList.find((b) => b.id === 116),
    biscuitList.find((b) => b.id === 103),
    biscuitList.find((b) => b.id === 104),
  ].filter(Boolean);

  const featuredCookies = flavorList.slice(0, 6);

  const navItems = [
    {
      name: "Biscuits",
      href: "/biscuits",
      dropdownItems: featuredBiscuits,
      viewAllLabel: `View all ${biscuitList.length} biscuits`,
    },
    {
      name: "Cookies",
      href: "/flavors",
      dropdownItems: featuredCookies,
      viewAllLabel: `View all ${flavorList.length} cookies`,
    },
    { name: "Millet Range", href: "/biscuits?category=Millet+Biscuits" },
    { name: "Box Builder", href: "/box-builder" },
  ];

  const searchResults = searchQuery.trim()
    ? allProducts.filter((item) => {
        const q = searchQuery.toLowerCase();
        return (
          item.name.toLowerCase().includes(q) ||
          item.category.toLowerCase().includes(q) ||
          item.description.toLowerCase().includes(q) ||
          (item.base && item.base.toLowerCase().includes(q)) ||
          (item.productType && item.productType.toLowerCase().includes(q))
        );
      })
    : [...featuredBiscuits.slice(0, 4), ...featuredCookies.slice(0, 2)];

  useEffect(() => {
    if (searchOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [searchOpen]);

  const handleSelectResult = (slug) => {
    setSearchOpen(false);
    setSearchQuery("");
    navigate(`/flavors/${slug}`);
  };

  return (
    <motion.header
      initial={{ y: -64, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 border-b-2 border-[#3A2418]/15 bg-[#FFF8EB]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-4 py-3 md:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <Link
          to="/"
          className="whitespace-nowrap shrink-0 font-['Luckiest_Guy'] text-2xl tracking-wider text-[#3A2418] transition-transform hover:scale-[1.03] md:text-3xl"
        >
          Monila&apos;s Cookies
        </Link>

        {/* Zone 2: Clean single-line Navigation */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <div
              key={item.name}
              className="relative"
              onMouseEnter={() => setHovered(item.name)}
              onMouseLeave={() => setHovered(null)}
            >
              <Link
                to={item.href}
                className="flex items-center gap-1 whitespace-nowrap shrink-0 text-[15px] font-semibold tracking-wide text-[#3A2418] transition-colors hover:text-[#F97316]"
              >
                {item.name}
                {item.dropdownItems && (
                  <ChevronDown
                    size={16}
                    className={`transition-transform duration-200 ${
                      hovered === item.name ? "rotate-180" : ""
                    }`}
                  />
                )}
              </Link>

              {hovered === item.name && (
                <motion.div
                  layoutId="navbar-underline"
                  className="absolute -bottom-1.5 left-0 right-0 h-[2.5px] rounded-full bg-[#F97316]"
                />
              )}

              <AnimatePresence>
                {item.dropdownItems && hovered === item.name && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    transition={{ duration: 0.18 }}
                    className="absolute left-1/2 top-9 z-50 w-64 -translate-x-1/2 rounded-2xl border-[3px] border-[#3A2418] bg-[#FFF8EB] p-2.5 shadow-[6px_6px_0_#3A2418]"
                  >
                    {item.name === "Biscuits" && (
                      <div className="mb-1.5 grid grid-cols-2 gap-1.5 border-b border-[#3A2418]/10 pb-2">
                        <Link
                          to="/biscuits?category=Millet+Biscuits"
                          onClick={() => setHovered(null)}
                          className="rounded-lg bg-[#DCF5D5] px-2 py-1.5 text-center text-[11px] font-bold text-[#2F6F3E] transition hover:bg-[#c6ebb9]"
                        >
                          Millet (7)
                        </Link>
                        <Link
                          to="/biscuits?category=Maida+Biscuits"
                          onClick={() => setHovered(null)}
                          className="rounded-lg bg-[#FFE8C2] px-2 py-1.5 text-center text-[11px] font-bold text-[#9A5B13] transition hover:bg-[#ffdba0]"
                        >
                          Maida (10)
                        </Link>
                      </div>
                    )}

                    {item.dropdownItems.map((entry) => (
                      <Link
                        key={entry.slug}
                        to={`/flavors/${entry.slug}`}
                        onClick={() => setHovered(null)}
                        className="flex items-center gap-3 rounded-xl px-2.5 py-2 text-sm font-semibold text-[#3A2418] transition-colors hover:bg-[#FFE2B5]"
                      >
                        <img
                          src={entry.image}
                          alt={entry.name}
                          referrerPolicy="no-referrer"
                          className="h-9 w-9 shrink-0 rounded-lg border border-[#3A2418]/20 object-cover"
                        />
                        <span className="truncate">{entry.name}</span>
                      </Link>
                    ))}
                    <Link
                      to={item.href}
                      onClick={() => setHovered(null)}
                      className="mt-1 flex items-center justify-between rounded-xl border-t border-[#3A2418]/10 px-3 pt-2.5 pb-1 text-xs font-bold uppercase tracking-wide text-[#F97316] hover:text-[#3A2418]"
                    >
                      {item.viewAllLabel}
                      <ChevronRight size={14} />
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </nav>

        {/* Zone 3: Search + Bag + Primary CTA */}
        <div className="hidden items-center gap-3 shrink-0 md:flex">
          <button
            type="button"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search biscuits and cookies"
            className="flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] border-[#3A2418] bg-white text-[#3A2418] transition hover:bg-[#FACC15] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F97316]"
          >
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>

          <Link
            to="/cart"
            aria-label={`Shopping bag with ${count} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] border-[#3A2418] bg-white text-[#3A2418] shadow-[3px_3px_0_#3A2418] transition hover:bg-[#FACC15]"
          >
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute -right-1.5 -top-1.5 flex h-5 min-w-[20px] items-center justify-center rounded-full border border-[#3A2418] bg-[#F97316] px-1 text-[11px] font-bold text-white tabular-nums">
                {count}
              </span>
            )}
          </Link>

          <Link
            to="/biscuits"
            className="group inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-full border-[2.5px] border-[#3A2418] bg-[#F97316] px-5 py-2 text-sm font-bold text-white shadow-[3px_3px_0_#3A2418] transition hover:-translate-y-0.5 hover:bg-[#ea660d] hover:shadow-[4px_4px_0_#3A2418]"
          >
            Order Now
            <ChevronRight
              size={16}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        {/* Mobile Controls */}
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => {
              setSearchOpen((v) => !v);
              setMobileMenuOpen(false);
            }}
            aria-label="Search biscuits and cookies"
            className="flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] border-[#3A2418] bg-white text-[#3A2418]"
          >
            {searchOpen ? <X size={18} /> : <Search size={18} />}
          </button>

          <Link
            to="/cart"
            aria-label={`Shopping bag with ${count} items`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] border-[#3A2418] bg-white text-[#3A2418] shadow-[2px_2px_0_#3A2418]"
          >
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center rounded-full border border-[#3A2418] bg-[#F97316] px-1 text-[10px] font-bold text-white tabular-nums">
                {count}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen((v) => !v);
              setSearchOpen(false);
            }}
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full border-[2.5px] border-[#3A2418] bg-white text-[#3A2418] shadow-[2px_2px_0_#3A2418]"
          >
            {mobileMenuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
        </div>
      </div>

      {/* Live Slide-Down Search Panel */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="border-t-2 border-[#3A2418]/15 bg-[#FFF8EB] px-4 py-4 shadow-lg md:px-8"
          >
            <div className="mx-auto max-w-3xl">
              <div className="flex items-center gap-3 rounded-2xl border-[2.5px] border-[#3A2418] bg-white px-4 py-2.5 shadow-[4px_4px_0_#3A2418]">
                <Search size={18} className="shrink-0 text-[#6B5A4D]" />
                <input
                  ref={inputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search nankhatai, cumin, ragi, jowar cranberry, choc chunk..."
                  className="w-full bg-transparent text-sm font-medium text-[#2D1C14] outline-none placeholder:text-[#8E7A6B]"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery("")}
                    className="text-xs font-semibold text-[#F97316] hover:underline"
                  >
                    Clear
                  </button>
                )}
              </div>

              {searchResults.length === 0 ? (
                <p className="mt-4 text-center text-sm font-medium text-[#6B5A4D]">
                  No biscuits or cookies match &ldquo;{searchQuery}&rdquo;. Try
                  another flavor!
                </p>
              ) : (
                <div className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2">
                  {searchResults.slice(0, 6).map((item) => (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => handleSelectResult(item.slug)}
                      className="flex items-center gap-3 rounded-xl border border-[#3A2418]/15 bg-white p-2 text-left transition hover:border-[#3A2418] hover:bg-[#FFE8C2]"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-sm font-bold text-[#2D1C14]">
                          {item.name}
                        </p>
                        <p className="text-xs text-[#6B5A4D]">
                          {item.productType === "biscuit" ? "Biscuit" : "Cookie"}
                          {" · "}
                          {item.category} ·{" "}
                          <span className="font-semibold text-[#F97316] tabular-nums">
                            ₹{item.price}
                          </span>
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t-2 border-[#3A2418]/15 bg-[#FFF8EB] md:hidden"
          >
            <div className="flex flex-col px-5 py-4">
              {navItems.map((item) => {
                const isOpen = mobileDropdown === item.name;
                return (
                  <div
                    key={item.name}
                    className="border-b border-[#3A2418]/10 last:border-b-0"
                  >
                    {item.dropdownItems ? (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setMobileDropdown(isOpen ? null : item.name)
                          }
                          className="flex w-full items-center justify-between py-3 text-base font-bold text-[#3A2418]"
                        >
                          {item.name}
                          <ChevronDown
                            size={18}
                            className={`transition-transform ${
                              isOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {isOpen && (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              className="ml-2 space-y-1 overflow-hidden pb-3"
                            >
                              {item.name === "Biscuits" && (
                                <div className="mb-1.5 flex gap-2 px-2">
                                  <Link
                                    to="/biscuits?category=Millet+Biscuits"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-lg bg-[#DCF5D5] px-2.5 py-1 text-xs font-bold text-[#2F6F3E]"
                                  >
                                    Millet (7)
                                  </Link>
                                  <Link
                                    to="/biscuits?category=Maida+Biscuits"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="rounded-lg bg-[#FFE8C2] px-2.5 py-1 text-xs font-bold text-[#9A5B13]"
                                  >
                                    Maida (10)
                                  </Link>
                                </div>
                              )}
                              {item.dropdownItems.map((entry) => (
                                <Link
                                  key={entry.slug}
                                  to={`/flavors/${entry.slug}`}
                                  onClick={() => setMobileMenuOpen(false)}
                                  className="block rounded-lg px-3 py-2 text-sm font-semibold text-[#5A4435] hover:bg-[#FFE2B5]"
                                >
                                  {entry.name}
                                </Link>
                              ))}
                              <Link
                                to={item.href}
                                onClick={() => setMobileMenuOpen(false)}
                                className="flex items-center justify-between rounded-lg px-3 py-2 text-xs font-bold uppercase tracking-wide text-[#F97316] hover:bg-[#FFE2B5]"
                              >
                                {item.viewAllLabel}
                                <ChevronRight size={14} />
                              </Link>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <Link
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="block py-3 text-base font-bold text-[#3A2418]"
                      >
                        {item.name}
                      </Link>
                    )}
                  </div>
                );
              })}

              <Link
                to="/biscuits"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-5 flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-[#F97316] py-3 text-sm font-bold text-white shadow-[4px_4px_0_#3A2418]"
              >
                Order Biscuits &amp; Cookies
                <ChevronRight size={18} />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}