"use client";

import Navigation from "./Navigation";
import Footer from "./Footer";
import SmoothScroll from "./SmoothScroll";
import CustomCursor from "./CustomCursor";

export default function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Navigation />
      <main>{children}</main>
      <Footer />
      <svg className="film-grain" xmlns="http://www.w3.org/2000/svg">
        <filter id="grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#grain)" />
      </svg>
    </>
  );
}
