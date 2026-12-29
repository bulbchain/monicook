import { Truck } from "lucide-react";

export default function Offers() {
return(
    <div className="overflow-hidden bg-black py-2.5 text-white">
        <div className="marquee-track flex w-max gap-16 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, block) => (
            <div key={block} className="flex gap-16">
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="flex items-center gap-2 text-[0.7rem] font-medium uppercase tracking-[0.18em]"
                >
                  <Truck className="h-3.5 w-3.5" strokeWidth={2.2} />
                  Free shipping on orders over 1500₹
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
);
}