"use client";

import { TextRevealByWord } from "@/components/ui/text-reveal";

export function BookingSection() {
  return (
    <div className="w-full bg-white dark:bg-zinc-900 pb-32">
      {/* Scroll Reveal Text */}
      <TextRevealByWord text="Prioritize your heart" />
    </div>
  );
}
