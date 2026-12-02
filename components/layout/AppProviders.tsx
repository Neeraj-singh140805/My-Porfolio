"use client";

import React from "react";
import { CityProvider } from "@/lib/cityContext";
import { ChapterProvider } from "@/lib/chapterContext";

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <CityProvider>
      <ChapterProvider>{children}</ChapterProvider>
    </CityProvider>
  );
}
