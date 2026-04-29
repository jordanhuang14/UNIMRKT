"use client";

import { useState } from "react";
import { HelpCircle, X } from "lucide-react";
import { Button } from "@/components/ui/Button";

const TIPS = [
  {
    title: "High-Quality Photos",
    description: "Use clear, well-lit images. The first photo is your listing's first impression!",
  },
  {
    title: "Detailed Descriptions",
    description: "Be thorough and honest about the item's condition, size, and any defects.",
  },
  {
    title: "Fair Pricing",
    description: "Research similar items to set competitive prices. Consider the item's condition.",
  },
  {
    title: "Honest Condition Assessment",
    description: "Accurately describe wear and tear. Transparency builds trust with buyers.",
  },
  {
    title: "Quick Responses",
    description: "Reply to messages promptly. Fast communication leads to faster sales.",
  },
];

export function ListingHelpButton() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        className="flex items-center gap-1.5 text-sm font-medium bg-clip-text text-transparent bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 hover:from-indigo-400 hover:via-purple-400 hover:to-rose-400 transition-all"
      >
        <HelpCircle size={18} className="text-purple-500" />
        Need help listing?
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setIsOpen(false)}
          />
          <div className="relative max-w-2xl w-full rounded-xl p-[2px] bg-gradient-to-r from-indigo-500 via-purple-500 to-rose-500 shadow-xl">
            <div className="relative bg-brand-black rounded-[10px]">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="absolute top-4 right-4 p-1 hover:bg-white/10 rounded-full transition-colors text-white/70 hover:text-white z-10"
                aria-label="Close"
              >
                <X size={20} />
              </button>
              
              <div className="px-6 pt-6 pb-4">
                <h2 className="text-lg font-bold mb-1 bg-clip-text text-transparent bg-gradient-to-r from-indigo-300 via-white to-rose-300">
                  Welcome to Selling on UniMrkt!
                </h2>
                <p className="text-sm text-white/70">
                  Follow these tips to create listings that sell quickly and build trust with buyers.
                </p>
              </div>
              
              <div className="px-6 pb-4 space-y-3">
                {TIPS.map((tip) => (
                  <div key={tip.title}>
                    <span className="font-medium text-white">{tip.title}:</span>{" "}
                    <span className="text-white/70">{tip.description}</span>
                  </div>
                ))}
              </div>
              
              <div className="px-6 pb-6">
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-full py-2.5 px-4 rounded-lg font-medium text-brand-black bg-gradient-to-r from-indigo-400 via-purple-400 to-rose-400 hover:from-indigo-300 hover:via-purple-300 hover:to-rose-300 transition-all"
                >
                  Got it!
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
