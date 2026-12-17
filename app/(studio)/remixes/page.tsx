import type { Metadata } from "next";
import { RemixesScreen } from "@/components/remixes/remixes-screen";

export const metadata: Metadata = {
  title: "My remixes",
  description: "Saved remixes, ready to open, duplicate or delete.",
};

export default function RemixesPage() {
  return (
    <main id="main">
      <RemixesScreen />
    </main>
  );
}
