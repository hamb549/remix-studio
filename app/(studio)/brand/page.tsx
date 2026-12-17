import type { Metadata } from "next";
import { BrandScreen } from "@/components/brand/brand-screen";

export const metadata: Metadata = {
  title: "Brand kit",
  description: "Your brand name, colours, fonts, logo, photos and links.",
};

export default function BrandPage() {
  return (
    <main id="main">
      <BrandScreen />
    </main>
  );
}
