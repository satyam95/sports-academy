"use client";

import { useState } from "react";

export function useSlider(length: number) {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);

  const next = () => {
    setDirection(1);
    setIndex((prev) => (prev + 1) % length);
  };

  const prev = () => {
    setDirection(-1);
    setIndex((prev) => (prev - 1 + length) % length);
  };

  return {
    index,
    direction,
    next,
    prev,
  };
}
