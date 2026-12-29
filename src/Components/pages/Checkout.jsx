import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, CheckCircle2, MessageCircle, ShoppingBag } from "lucide-react";
import { useCart } from "../../context/CartContext";
import { WHATSAPP_NUMBER } from "../../data/flavors";

export default function Checkout() {
  const navigate = useNavigate();
  const { cart, subtotal, clearCart } = useCart();

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    notes: "",
  });
  const [orderSent, setOrderSent] = useState(false);

  const shipping = cart.length === 0 || subtotal >= 999 ? 0 : 99;
  const tax = subtotal * 0.05;
  const total = subtotal + shipping + tax;

  const updateField = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
  };

  const buildWhatsAppMessage = () => {
    const items = cart
      .map((item) => {
        const extra = item.customSummary ? `\n  (${item.customSummary})` : "";
        const note = item.giftNote ? `\n  Gift note: "${item.giftNote}"` : "";
        return `• ${item.name} (${item.size}) x${item.qty} — ₹${
          item.price * item.qty
        }${extra}${note}`;
      })
      .join("\n");

    return encodeURIComponent(
      `🍪 *New Order — Monila's Cookies*\n\n` +
        `*Customer Details:*\n` +
        `Name: ${form.name}\n` +
        `Phone: ${form.phone}\n` +
        `Address: ${form.address}\n` +
        (form.notes ? `Notes: ${form.notes}\n` : "") +
        `\n*Order Items:*\n${items}\n\n` +
        `Subtotal: ₹${subtotal.toFixed(2)}\n` +
        `Shipping: ${shipping === 0 ? "Free" : `₹${shipping}`}\n` +
        `Tax (5%): ₹${tax.toFixed(2)}\n` +
        `*Total: ₹${total.toFixed(2)}*\n\n` +
        `I'd like to confirm this fresh cookie order and complete payment.`
    );
  };

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${buildWhatsAppMessage()}`;

  const canSubmit =
    cart.length > 0 &&
    form.name.trim().length >= 2 &&
    form.phone.trim().length >= 10 &&
    form.address.trim().length >= 5;

  if (orderSent) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8EB] px-6 text-center">
        <CheckCircle2 size={54} className="text-[#F97316]" />
        <h1 className="mt-5 text-3xl font-bold text-[#2D1C14]">
          Order Ready in WhatsApp
        </h1>
        <p className="mt-3 max-w-md text-[#5E4B3E]">
          Once you send the pre-filled message, our bakers will confirm your warm
          batch window and payment link.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={() => {
              clearCart();
              navigate("/flavors");
            }}
            className="rounded-full border-[3px] border-[#3A2418] bg-[#F97316] px-7 py-3 text-sm font-bold text-white shadow-[4px_4px_0_#3A2418]"
          >
            Clear Cart &amp; Keep Browsing
          </button>
          <button
            type="button"
            onClick={() => setOrderSent(false)}
            className="rounded-full border-[3px] border-[#3A2418] bg-white px-6 py-3 text-sm font-bold text-[#3A2418]"
          >
            Back to Summary
          </button>
        </div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="flex min-h-screen flex-col items-center justify-center bg-[#FFF8EB] px-6 text-center">
        <ShoppingBag size={48} className="text-[#F97316]" />
        <h1 className="mt-6 text-3xl font-bold text-[#2D1C14]">
          Nothing to Checkout
        </h1>
        <p className="mt-2 text-[#6B5A4D]">
          Add some warm cookies to your box first.
        </p>
        <Link
          to="/flavors"
          className="mt-8 rounded-full border-[3px] border-[#3A2418] bg-white px-8 py-3 text-sm font-bold shadow-[4px_4px_0_#3A2418] hover:bg-[#FACC15]"
        >
          Browse Cookies
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF8EB] pt-24 pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <button
          type="button"
          onClick={() => navigate("/cart")}
          className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-[#5E4B3E] hover:text-[#F97316]"
        >
          <ArrowLeft size={16} />
          Back to Cart
        </button>

        <h1 className="cartoon-title text-[2.2rem] leading-[0.95] sm:text-[3rem] lg:text-[3.5rem]">
          Finish Your{" "}
          <span className="text-[#F97316]">Order</span>
        </h1>

        <p className="mt-3 max-w-xl text-base leading-7 text-[#5E4B3E]">
          We never deliver premade stock. Once you confirm on WhatsApp, our
          bakers start your fresh batch with real ingredients and zero
          artificial flavors.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.35fr_0.9fr]">
          <section className="rounded-[28px] border-[3px] border-[#3A2418] bg-white p-6 shadow-[6px_6px_0_#3A2418] sm:p-8">
            <h2 className="text-xl font-bold text-[#2D1C14]">Delivery Details</h2>

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#5E4B3E]">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={form.name}
                  onChange={updateField("name")}
                  placeholder="Your name"
                  className="w-full rounded-xl border-2 border-[#3A2418] bg-[#FFF8EB] px-4 py-3 text-sm font-medium outline-none focus:bg-white focus:ring-2 focus:ring-[#F97316]/40"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#5E4B3E]">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  value={form.phone}
                  onChange={updateField("phone")}
                  placeholder="10-digit mobile number"
                  className="w-full rounded-xl border-2 border-[#3A2418] bg-[#FFF8EB] px-4 py-3 text-sm font-medium outline-none focus:bg-white focus:ring-2 focus:ring-[#F97316]/40"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#5E4B3E]">
                  Delivery Address *
                </label>
                <textarea
                  value={form.address}
                  onChange={updateField("address")}
                  rows={3}
                  placeholder="House no., street, city, pincode"
                  className="w-full resize-none rounded-xl border-2 border-[#3A2418] bg-[#FFF8EB] px-4 py-3 text-sm font-medium outline-none focus:bg-white focus:ring-2 focus:ring-[#F97316]/40"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-xs font-bold text-[#5E4B3E]">
                  Order Notes (optional)
                </label>
                <textarea
                  value={form.notes}
                  onChange={updateField("notes")}
                  rows={2}
                  placeholder="Warm delivery preference, landmark, or gift instructions..."
                  className="w-full resize-none rounded-xl border-2 border-[#3A2418] bg-[#FFF8EB] px-4 py-3 text-sm font-medium outline-none focus:bg-white focus:ring-2 focus:ring-[#F97316]/40"
                />
              </div>
            </div>
          </section>

          <aside className="h-fit rounded-[28px] border-[3px] border-[#3A2418] bg-white p-6 shadow-[6px_6px_0_#3A2418] lg:sticky lg:top-24">
            <h2 className="text-xl font-bold text-[#2D1C14]">Order Summary</h2>

            <ul className="mt-5 space-y-3 border-b border-[#3A2418]/15 pb-5">
              {cart.map((item) => (
                <li key={item.id} className="text-sm">
                  <div className="flex justify-between gap-3">
                    <span className="font-semibold text-[#2D1C14]">
                      {item.name}{" "}
                      <span className="text-[#6B5A4D]">×{item.qty}</span>
                    </span>
                    <span className="shrink-0 font-bold tabular-nums">
                      ₹{(item.price * item.qty).toFixed(0)}
                    </span>
                  </div>
                  {item.customSummary && (
                    <p className="mt-0.5 text-xs text-[#6B5A4D]">
                      {item.customSummary}
                    </p>
                  )}
                </li>
              ))}
            </ul>

            <div className="mt-5 space-y-3 text-sm">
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

            <a
              href={canSubmit ? whatsappUrl : undefined}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => {
                if (!canSubmit) {
                  e.preventDefault();
                } else {
                  setOrderSent(true);
                }
              }}
              className={`mt-6 flex w-full items-center justify-center gap-2 rounded-full border-[3px] border-[#3A2418] py-3.5 text-sm font-bold text-white shadow-[4px_4px_0_#3A2418] transition hover:-translate-y-0.5 ${
                canSubmit
                  ? "bg-[#25D366] hover:bg-[#1fb959]"
                  : "cursor-not-allowed bg-[#B8ADA3] opacity-70 shadow-none"
              }`}
            >
              <MessageCircle size={19} />
              Send Order on WhatsApp
            </a>

            {!canSubmit && (
              <p className="mt-3 text-center text-xs font-medium text-[#6B5A4D]">
                Enter your name, 10-digit phone number, and address to continue.
              </p>
            )}
          </aside>
        </div>
      </div>
    </main>
  );
}
