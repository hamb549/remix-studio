import type { Metadata } from "next";
import { FullPreview } from "@/components/preview/full-preview";

export const metadata: Metadata = {
  title: "Remix preview",
  description: "A saved remix, rebuilt with your own brand.",
};

export default async function RemixPreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <FullPreview id={id} />;
}
