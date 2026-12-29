import { Flame, Leaf, ShieldCheck } from "lucide-react";

const PROMISES = [
  {
    icon: Flame,
    title: "Never Premade",
    body: "We don't stock shelves or ship stale batches. Your cookies enter the oven only after your order is placed.",
    bg: "#FFE2B5",
  },
  {
    icon: Leaf,
    title: "No Artificial Flavors",
    body: "Zero synthetic essences, preservatives, or palm oil. Just real vanilla bean, crushed cardamom, cacao, and jaggery.",
    bg: "#DCF5D5",
  },
  {
    icon: ShieldCheck,
    title: "Rich Quality Ingredients",
    body: "48-hour cultured brown butter, 70% Belgian dark chocolate, roasted nuts, and stone-ground ragi & jowar millets.",
    bg: "#FEF08A",
  },
];

export default function RawFlavor() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:px-8">
      <div className="rounded-[26px] border-[3px] border-[#3A2418] bg-white p-6 shadow-[6px_6px_0_#3A2418] sm:p-8">
        <div className="mb-6 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-xl font-bold text-[#2D1C14] sm:text-2xl">
            Baked Fresh After You Order — Our Promise
          </h2>
          <p className="text-sm font-medium text-[#6B5A4D]">
            Zero shelf storage · Straight from oven to box
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:divide-x md:divide-[#3A2418]/15">
          {PROMISES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className={`flex items-start gap-4 ${idx > 0 ? "md:pl-6" : ""}`}
              >
                <div
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border-2 border-[#3A2418] text-[#3A2418]"
                  style={{ backgroundColor: item.bg }}
                  aria-hidden="true"
                >
                  <Icon size={22} />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#2D1C14]">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm leading-6 text-[#5E4B3E]">
                    {item.body}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}