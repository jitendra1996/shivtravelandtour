"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

import backToTopIcon from "@/assets/images/Home/back-to-top.png";

export function BackToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="fixed bottom-24 right-3 z-40 rounded-full shadow-lg transition hover:scale-105 lg:bottom-6"
      aria-label="Back to top"
    >
      <Image src={backToTopIcon} alt="" width={44} height={44} />
    </button>
  );
}
