import { useState } from "react";
import { Pause, Play, Star } from "lucide-react";
import { motion } from "framer-motion";
import { HeartCookieSketch } from "./CookieSketches";

const REVIEWS_FORWARD = [
  {
    id: 1,
    name: "Ananya Deshmukh",
    location: "Bandra, Mumbai",
    cookie: "Sea Salt Chonk",
    rating: 5,
    avatarBg: "#FFE2B5",
    quote:
      "Warmed it for three minutes in the air fryer and the dark chocolate pooled everywhere. Flaky salt on top makes it completely addictive.",
  },
  {
    id: 2,
    name: "Rohan Kulkarni",
    location: "Indiranagar, Bengaluru",
    cookie: "Biscoff Caramel",
    rating: 5,
    avatarBg: "#FFE8C2",
    quote:
      "Ordered a Box of 6 for my team's Friday hangout and every single Biscoff Caramel vanished in under ten minutes.",
  },
  {
    id: 3,
    name: "Meera Nair",
    location: "Khan Market, Delhi",
    cookie: "Pistachio Matcha",
    rating: 5,
    avatarBg: "#DCF5D5",
    quote:
      "Finally a matcha cookie that tastes like real roasted pistachio and good tea instead of just sugar. Crisp edge, super soft center.",
  },
  {
    id: 4,
    name: "Kabir Malhotra",
    location: "Juhu, Mumbai",
    cookie: "Custom Box of 12",
    rating: 5,
    avatarBg: "#FDE68A",
    quote:
      "Sent a Party Box with a handwritten note for my sister's birthday. She texted me twice before she even finished the first cookie.",
  },
  {
    id: 5,
    name: "Priya Subramanian",
    location: "Koramangala, Bengaluru",
    cookie: "Red Velvet Melt",
    rating: 5,
    avatarBg: "#FFD6E7",
    quote:
      "Slightly chilled straight from the box it tastes like red velvet cheesecake wrapped inside a rich cocoa cookie.",
  },
];

const REVIEWS_BACKWARD = [
  {
    id: 6,
    name: "Siddharth Rao",
    location: "Powai, Mumbai",
    cookie: "Double Fudge Melt",
    rating: 5,
    avatarBg: "#E9D5FF",
    quote:
      "Deep dark cocoa without being overly sweet. Easily the thickest, fudgiest eggless cookie I have ordered online.",
  },
  {
    id: 7,
    name: "Neha Chatterjee",
    location: "Hauz Khas, Delhi",
    cookie: "Honey Oat Chonk",
    rating: 5,
    avatarBg: "#FED7AA",
    quote:
      "The brown-butter aroma hits as soon as you lift the lid. Pairs so nicely with my evening ginger chai.",
  },
  {
    id: 8,
    name: "Arjun Menon",
    location: "HSR Layout, Bengaluru",
    cookie: "Hazelnut Stuffed",
    rating: 5,
    avatarBg: "#FCE7F3",
    quote:
      "Pulled it apart warm and the roasted hazelnut filling stretched right across. Zero chance I am ordering a single cookie next time.",
  },
  {
    id: 9,
    name: "Tanvi Joshi",
    location: "Pali Hill, Mumbai",
    cookie: "Cardamom Pistachio",
    rating: 5,
    avatarBg: "#BBF7D0",
    quote:
      "Subtle green cardamom and crunchy pistachios feel genuinely thoughtful—like a proper bakehouse recipe, not a factory biscuit.",
  },
  {
    id: 10,
    name: "Devika Kapoor",
    location: "Vasant Vihar, Delhi",
    cookie: "Honey PB Crunch",
    rating: 5,
    avatarBg: "#FEF08A",
    quote:
      "Sweet, salty, nutty, and chewy in every bite. Delivery arrived fast and the ribbon box looked gift-ready.",
  },
];

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

function ReviewCard({ review }) {
  return (
    <article className="mx-3 flex w-[300px] shrink-0 flex-col justify-between rounded-[24px] border-[3px] border-[#3A2418] bg-white p-5 shadow-[5px_5px_0_#3A2418] sm:w-[340px] sm:p-6">
      <div>
        <div
          className="flex items-center gap-1"
          aria-label={`${review.rating} out of 5 stars`}
        >
          {Array.from({ length: review.rating }).map((_, idx) => (
            <Star
              key={idx}
              size={16}
              className="fill-[#FACC15] text-[#3A2418]"
              strokeWidth={2}
            />
          ))}
        </div>

        <p className="mt-3.5 text-sm font-medium leading-6 text-[#2D1C14] sm:text-[15px]">
          &ldquo;{review.quote}&rdquo;
        </p>
      </div>

      <div className="mt-5 flex items-center gap-3 border-t border-[#3A2418]/12 pt-4">
        <div
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#3A2418] text-xs font-bold text-[#3A2418]"
          style={{ backgroundColor: review.avatarBg }}
          aria-hidden="true"
        >
          {getInitials(review.name)}
        </div>

        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#2D1C14]">
            {review.name}
          </p>
          <p className="truncate text-xs font-medium text-[#6B5A4D]">
            {review.location} ·{" "}
            <span className="font-semibold text-[#F97316]">{review.cookie}</span>
          </p>
        </div>
      </div>
    </article>
  );
}

function ReviewRow({ items, direction, paused }) {
  return (
    <div className="overflow-hidden py-1.5">
      <div
        className={`${
          direction === "forward" ? "marquee-track-left" : "marquee-track-right"
        } ${paused ? "marquee-paused" : ""}`}
      >
        {[...items, ...items, ...items].map((review, index) => (
          <ReviewCard key={`${review.id}-${index}`} review={review} />
        ))}
      </div>
    </div>
  );
}

export default function ReviewsMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <motion.section
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className="py-14 lg:py-20"
    >
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 sm:px-6 md:px-8">
        <div className="flex items-center gap-3">
          <HeartCookieSketch className="h-11 w-11 sm:h-12 sm:w-12" />
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-[#2D1C14] sm:text-3xl md:text-4xl">
              Loved by Cookie Fans
            </h2>
            <p className="mt-0.5 text-sm font-medium text-[#6B5A4D] tabular-nums">
              4.9 / 5 average · 2,400+ verified bakery orders
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? "Resume reviews marquee" : "Pause reviews marquee"}
          className="inline-flex items-center gap-2 rounded-full border-[2.5px] border-[#3A2418] bg-white px-4 py-2 text-xs font-bold text-[#3A2418] shadow-[3px_3px_0_#3A2418] transition hover:bg-[#FACC15]"
        >
          {paused ? <Play size={14} /> : <Pause size={14} />}
          {paused ? "Play" : "Pause"}
        </button>
      </div>

      <div className="marquee-group marquee-fade mt-10 space-y-5">
        <ReviewRow
          items={REVIEWS_FORWARD}
          direction="forward"
          paused={paused}
        />
        <ReviewRow
          items={REVIEWS_BACKWARD}
          direction="backward"
          paused={paused}
        />
      </div>
    </motion.section>
  );
}
