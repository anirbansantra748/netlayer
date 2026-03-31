"use client";

import React, { Suspense } from "react";
import SmoothScroll from "@/components/SmoothScroll";
import CustomCursor from "@/components/CustomCursor";

const HomeWebGL = React.lazy(() => import("@/components/HomeWebGL"));

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <CustomCursor />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading graphics...</div>}>
        <HomeWebGL />
      </Suspense>
    </>
  );
}
