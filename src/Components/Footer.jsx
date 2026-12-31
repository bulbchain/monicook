import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="mt-10 border-t-[3px] border-[#3A2418] bg-[#3A2418] px-4 py-12 text-[#FFF8EB] sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4">
          <div>
            <Link
              to="/"
              className="font-['Luckiest_Guy'] text-2xl tracking-wider text-[#FACC15] transition hover:text-[#FFF8EB]"
            >
              Monila&apos;s Cookies
            </Link>
            <p className="mt-2 max-w-xs text-sm leading-6 text-[#FFF8EB]/75">
              Healthy millet &amp; classic bakery biscuits plus thick cookies,
              baked fresh only after you place your order—zero artificial
              flavors.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#FACC15]">Shop</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#FFF8EB]/80">
              <li>
                <Link to="/biscuits" className="transition hover:text-white">
                  All Biscuits
                </Link>
              </li>
              <li>
                <Link
                  to="/biscuits?category=Millet+Biscuits"
                  className="transition hover:text-white"
                >
                  Millet Biscuits
                </Link>
              </li>
              <li>
                <Link
                  to="/biscuits?category=Maida+Biscuits"
                  className="transition hover:text-white"
                >
                  Maida Biscuits
                </Link>
              </li>
              <li>
                <Link to="/flavors" className="transition hover:text-white">
                  All Cookies
                </Link>
              </li>
              <li>
                <Link to="/box-builder" className="transition hover:text-white">
                  Build a Box
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#FACC15]">Favorites</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#FFF8EB]/80">
              <li>
                <Link
                  to="/flavors/nankhatai-biscuit"
                  className="transition hover:text-white"
                >
                  Nankhatai Biscuit
                </Link>
              </li>
              <li>
                <Link
                  to="/flavors/raagi-nankhatai-biscuit"
                  className="transition hover:text-white"
                >
                  Raagi Nankhatai
                </Link>
              </li>
              <li>
                <Link
                  to="/flavors/jowar-cranberry-biscuit"
                  className="transition hover:text-white"
                >
                  Jowar Cranberry
                </Link>
              </li>
              <li>
                <Link
                  to="/flavors/biscoff-caramel-core"
                  className="transition hover:text-white"
                >
                  Biscoff Caramel
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold text-[#FACC15]">Bakehouse</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#FFF8EB]/80">
              <li>Daily · 9:00 AM – 10:30 PM</li>
              <li>Free delivery above ₹999</li>
              <li>Order directly on WhatsApp</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[#FFF8EB]/15 pt-6 text-center text-xs text-[#FFF8EB]/60">
          &copy; {new Date().getFullYear()} Monila&apos;s Cookies. All rights
          reserved.
        </div>
      </div>
    </footer>
  );
}
