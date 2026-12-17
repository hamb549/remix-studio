import type { Metadata } from "next";
import { AddSiteScreen } from "@/components/queue/add-site-screen";

export const metadata: Metadata = {
  title: "Add a site",
  description: "Queue a public link for the Remix Studio extractor.",
};

export default function AddSitePage() {
  return (
    <main id="main">
      <AddSiteScreen />
    </main>
  );
}
