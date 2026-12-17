"use client";

import { createContext, useContext, type ReactNode } from "react";
import type { PreviewModel } from "@/lib/preview-model";

const BrandContext = createContext<PreviewModel | null>(null);
const PreviewWidthContext = createContext(1280);

export function BrandProvider({
  model,
  width = 1280,
  children,
}: {
  model: PreviewModel;
  width?: number;
  children: ReactNode;
}) {
  return (
    <BrandContext.Provider value={model}>
      <PreviewWidthContext.Provider value={width}>{children}</PreviewWidthContext.Provider>
    </BrandContext.Provider>
  );
}

export function useBrand(): PreviewModel {
  const value = useContext(BrandContext);
  if (!value) throw new Error("useBrand must be used inside BrandProvider");
  return value;
}

/** The frame width in CSS pixels. The preview lays out from this, not from the window. */
export function usePreviewWidth(): number {
  return useContext(PreviewWidthContext);
}
