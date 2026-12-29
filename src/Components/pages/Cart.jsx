import { Link, useNavigate } from "react-router-dom";
import {
  Trash2,
  ShieldCheck,
  Truck,
  ChevronRight,
  MessageCircle,
  Gift,
} from "lucide-react";
import { useCart } from "../../context/CartContext";
import { CookieSketch } from "../CookieSketches";

const FREE_SHIPPING_THRESHOLD = 999;

export default function Cart() {
  const navigate = useNavigate();
  const { cart, subtotal, increaseQty, decreaseQty, removeItem } = useCart();

  const shipping = cart.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : 99;
  const remainingForFree = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  return (
    <main className="min-h-screen bg-[#FFF8EB] pt-24 pb-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <CookieSketch className="h-11 w-11" />
          <h1 className="cartoon-title text-[2.2rem] leading-[0.95] sm:text-[3rem] lg:text-[3.6rem]">
            Review Your{" "}
            <span className="text-[#F97316]">Box</span>
          </h1>
        </div>

        <p className="mt-3 max-w-xl text-base leading-7 text-[#5E4B3E]">
          Double-check your warm cookie selection before sending your order.
        </p>

        {/* Free Delivery Progress Meter */}
        {cart.length > 0 && (
          <div className="mt-6 max-w-xl rounded-2xl border-2 border-[#3A2418] bg-white p-4 shadow-[4px_4px_0_#3A2418]">
            <p className="text-sm font-semibold text-[#2D1C14]">
              {remainingForFree === 0
                ? "You unlocked FREE doorstep delivery!"
                : `Add ₹${remainingForFree.toFixed(0)} more for free delivery`}
            </p>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full border border-[#3A2418] bg-[#FFF8EB]">
              <div
                className="h-full bg-[#F97316] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-8 lg:grid-cols-[1.55fr_0.85fr] lg:gap-10">
          <section className="space-y-4">
            {cart.length === 0 ? (
              <div className="rounded-[28px] border-[3px] border-[#3A2418] bg-white p-10 text-center shadow-[6px_6px_0_#3A2418] sm:p-12">
                <h2 className="text-2xl font-bold text-[#2D1C14]">
                  Your Cookie Box is Empty
                </h2>
                <p className="mt-2 text-sm text-[#6B5A4D]">
                  Start with a single giant chunk or mix your own discounted box.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/flavors"
                    className="inline-flex items-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-[#F97316] px-6 py-3 text-sm font-bold text-white shadow-[4px_4px_0_#3A2418] hover:bg-[#ea660d]"
                  >
                    Browse Cookies
                    <ChevronRight size={17} />
                  </Link>
                  <Link
                    to="/box-builder"
                    className="inline-flex items-center gap-2 rounded-full border-[3px] border-[#3A2418] bg-white px-6 py-3 text-sm font-bold text-[#3A2418] shadow-[4px_4px_0_#3A2418] hover:bg-[#FACC15]"
                  >
                    Build a Box
                  </Link>
                </div>
              </div>
            ) : (
              cart.map((item) => (
                <article
                  key={item.id}
                  className="flex items-start gap-4 rounded-[24px] border-[3px] border-[#3A2418] bg-white p-4 shadow-[5px_5px_0_#3A2418]"
                >
                  <Link
                    to={item.isCustomBox ? "/box-builder" : `/flavors/${item.slug}`}
                    className="w-20 shrink-0 sm:w-24"
                  >
                    <div
                      className="aspect-square overflow-hidden rounded-2xl border-2 border-[#3A2418]"
                      style={{ backgroundColor: item.color || "#FFE5AE" }}
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-full w-full object-cover"
                      />
                    </div>
                  </Link>

                  <div className="flex min-w-0 flex-1 flex-col">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <Link
                          to={
                            item.isCustomBox
                              ? "/box-builder"
                              : `/flavors/${item.slug}`
                          }
                        >
                          <h2 className="truncate text-lg font-bold text-[#2D1C14] hover:text-[#F97316]">
                            {item.name}
                          </h2>
                        </Link>
                        <p className="text-xs font-medium text-[#6B5A4D]">
                          {item.size} · {item.category}
                        </p>
                      </div>
                      <p className="shrink-0 text-lg font-bold text-[#F97316] tabular-nums">
                        ₹{(item.price * item.qty).toFixed(0)}
                      </p>
                    </div>

                    {item.customSummary && (
                      <p className="mt-2 rounded-xl bg-[#FFF8EB] px-3 py-2 text-xs font-medium text-[#5E4B3E]">
                        {item.customSummary}
                      </p>
                    )}

                    {item.giftNote && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-[#5E4B3E]">
                        <Gift size={13} className="shrink-0 text-[#F97316]" />
                        Note: &ldquo;{item.giftNote}&rdquo;
                      </p>
                    )}

                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-3 rounded-full border-2 border-[#3A2418] bg-[#FFF8EB] px-3 py-1">
                        <button
                          type="button"
                          onClick={() => decreaseQty(item.id)}
                          aria-label={`Decrease quantity of ${item.name}`}
                          className="text-base font-bold leading-none"
                        >
                          −
                        </button>
                        <span className="min-w-[16px] text-center text-sm font-bold tabular-nums">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => increaseQty(item.id)}
                          aria-label={`Increase quantity of ${item.name}`}
                          className="text-base font-bold leading-none"
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#6B5A4D] hover:text-red-600"
                      >
                        <Trash2 size={14} />
                        Remove
                      </button>
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>

          <aside className="h-fit rounded-[28px] border-[3px] border-[#3A2418] bg-white p-6 shadow-[6px_6px_0_#3A2418] lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-[#2D1C14]">Order Summary</h2>

            <div className="mt-5 space-y-3 border-t border-[#3A2418]/15 pt-5 text-sm">
              <div className="flex justify-between">
                <span className="text-[#5E4B3E]">Subtotal</span>
                <span className="font-bold tabular-nums">
                  ₹{subtotal.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5E4B3E]">Shipping</span>
                <span className="font-bold text-[#F97316] tabular-nums">
                  {shipping === 0 ? "Free" : `₹${shipping}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5E4B3E]">Tax (5%)</span>
                <span className="font-bold tabular-nums">
                  ₹{tax.toFixed(2)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#3A2418]/15 pt-4 text-xl font-bold text-[#2D1C14]">
                <span>Total</span>
                <span className="text-[#F97316] tabular-nums">
                  ₹{total.toFixed(2)}
                </span>
              </div>
            </div>

            <button
              type="button"
              disabled={cart.length === 0}
              onClick={() => navigate("/checkout")}
              className="mt-6 w-full rounded-full border-[3px] border-[#3A2418] bg-[#F97316] py-3.5 text-base font-bold text-white shadow-[4px_4px_0_#3A2418] transition hover:-translate-y-0.5 hover:bg-[#ea660d] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Proceed to Checkout
            </button>

            <p className="mt-4 text-center text-xs font-semibold text-[#6B5A4D]">
              Order confirmation via WhatsApp
            </p>

            <div className="mt-4 flex justify-center gap-6 text-[#6B5A4D]">
              <ShieldCheck size={18} />
              <MessageCircle size={18} />
              <Truck size={18} />
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
