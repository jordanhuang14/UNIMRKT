"use client";

import { useState } from "react";

type Audience = "buyers" | "sellers";

type Step = {
  title: string;
  description: string;
};

const STEPS: Record<Audience, Step[]> = {
  buyers: [
    {
      title: "Browse & Filter",
      description:
        "Search through listings across categories like furniture, textbooks, clothing, and more. Use filters to narrow down by category and price range to find exactly what you're looking for.",
    },
    {
      title: "Connect & Negotiate",
      description:
        "Found something you like? Reach out directly to the seller to ask questions, negotiate the price, or confirm the deal — all in one place.",
    },
    {
      title: "Meet Up & Pay",
      description:
        "Once you've agreed on a price, choose from a list of designated safe meetup spots on campus, lock in a time, and complete the transaction using your preferred payment method — Venmo, Zelle, Cash App, cash, and more accepted.",
    },
  ],
  sellers: [
    {
      title: "Create Your Listing",
      description:
        "Snap some photos, set your price, and write a description of your item. Not sure how to make your listing stand out? We've got built-in tips and guidance to help you post with confidence.",
    },
    {
      title: "Manage Your Portfolio",
      description:
        "Keep track of all your active and past listings in one place with your personal seller portfolio — so you always know what's selling and what's still available.",
    },
    {
      title: "Connect & Close the Deal",
      description:
        "When a buyer reaches out, chat, negotiate, and agree on a price. Then pick from a list of safe, designated meetup spots, set a time, and get paid — however works best for you.",
    },
  ],
};

export function HomeLoggedOutSections() {
  const [audience, setAudience] = useState<Audience>("buyers");
  const steps = STEPS[audience];

  return (
    <div className="bg-[#030303] text-white">
      <section id="how-it-works" className="py-20 md:py-28 px-4 border-t border-white/5">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 md:mb-12 text-center">
            <span className="inline-block text-xs font-space uppercase tracking-[0.25em] text-white/40 mb-4">
              01 — How it works
            </span>
            <h2 className="font-clash text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
              How it works
            </h2>
            <p className="font-space text-base md:text-lg text-white/40 mt-4 max-w-xl mx-auto">
              {/* Add description text here */}
            </p>
          </div>

          <div
            role="tablist"
            aria-label="How it works audience"
            className="relative mx-auto mb-12 md:mb-16 flex w-full max-w-md items-center rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur-sm"
          >
            <span
              aria-hidden
              className={`absolute top-1 bottom-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-gradient-to-r from-indigo-400 to-rose-400 shadow-[0_8px_24px_-6px_rgba(129,140,248,0.6)] transition-transform duration-300 ease-out ${
                audience === "sellers" ? "translate-x-full" : "translate-x-0"
              }`}
            />
            <button
              type="button"
              role="tab"
              aria-selected={audience === "buyers"}
              onClick={() => setAudience("buyers")}
              className={`relative z-10 flex-1 rounded-full py-2.5 text-sm font-space font-semibold tracking-wide transition-colors duration-300 ${
                audience === "buyers" ? "text-[#030303]" : "text-white/60 hover:text-white/90"
              }`}
            >
              For buyers
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={audience === "sellers"}
              onClick={() => setAudience("sellers")}
              className={`relative z-10 flex-1 rounded-full py-2.5 text-sm font-space font-semibold tracking-wide transition-colors duration-300 ${
                audience === "sellers" ? "text-[#030303]" : "text-white/60 hover:text-white/90"
              }`}
            >
              For sellers
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {steps.map((step, idx) => (
              <div
                key={`${audience}-${idx}`}
                className="relative group rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm p-8 pt-10 hover:border-white/20 hover:bg-white/[0.04] transition animate-fade-in"
              >
                <div className="absolute -top-3 -left-3 h-10 w-10 rounded-full bg-gradient-to-br from-indigo-400 to-rose-400 flex items-center justify-center font-space font-bold text-sm text-[#030303] shadow-lg">
                  {idx + 1}
                </div>
                <h3 className="font-space text-xl font-semibold mb-3 text-white">
                  {step.title}
                </h3>
                <p className="font-space text-sm text-white/60 leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="our-mission" className="py-20 md:py-28 px-4 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12 md:mb-16 text-center">
            <span className="inline-block text-xs font-space uppercase tracking-[0.25em] text-white/40 mb-4">
              02 — Our mission
            </span>
            <h2 className="font-clash text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white/90 to-rose-300">
                Our mission
              </span>
            </h2>
          </div>

          <div className="rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.04] to-white/[0.01] p-8 md:p-12 space-y-6">
            <p className="font-space text-base md:text-lg text-white/70 leading-relaxed text-center max-w-3xl mx-auto">
              At Unimrkt, our mission is to make buying and selling simple, safe, and accessible for every student. We built this platform because students deserve a space of their own — somewhere to find great deals on the things they actually need, and a reliable way to pass along the things they don&apos;t.
            </p>
            <p className="font-space text-base md:text-lg text-white/60 leading-relaxed text-center max-w-3xl mx-auto">
              From textbooks to furniture, clothing to electronics, Unimrkt connects your campus community in one trusted marketplace — <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 to-rose-300 font-semibold">designed by students, for students.</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
