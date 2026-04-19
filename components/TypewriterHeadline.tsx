"use client";

import { useEffect, useState } from "react";

const HEADLINES = [
  "Snack like it's a fair day.",
  "Sweet just got serious.",
  "Five flavors. All killers. No fillers.",
  "Clouds worth chasing.",
  "Don't overthink it—just pick one.",
];

const TYPE_SPEED = 55;
const DELETE_SPEED = 30;
const PAUSE_AFTER_TYPE = 1800;
const PAUSE_AFTER_DELETE = 400;

export default function TypewriterHeadline() {
  const [displayed, setDisplayed] = useState("");
  const [headlineIndex, setHeadlineIndex] = useState(0);
  const [phase, setPhase] = useState<"typing" | "pausing" | "deleting" | "waiting">("typing");

  useEffect(() => {
    const target = HEADLINES[headlineIndex];

    if (phase === "typing") {
      if (displayed.length < target.length) {
        const t = setTimeout(() => setDisplayed(target.slice(0, displayed.length + 1)), TYPE_SPEED);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setPhase("deleting"), PAUSE_AFTER_TYPE);
        return () => clearTimeout(t);
      }
    }

    if (phase === "deleting") {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), DELETE_SPEED);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => {
          setHeadlineIndex((i) => (i + 1) % HEADLINES.length);
          setPhase("typing");
        }, PAUSE_AFTER_DELETE);
        return () => clearTimeout(t);
      }
    }
  }, [displayed, phase, headlineIndex]);

  return (
    <h2 className="text-4xl md:text-5xl font-black text-center mb-2 text-black">
      {displayed}
      <span className="animate-pulse">|</span>
    </h2>
  );
}
