import type { Metadata } from "next";
import { TokensScreen } from "@/components/settings/tokens-screen";

export const metadata: Metadata = {
  title: "API tokens",
  description: "Create and revoke personal tokens for the MCP server.",
};

export default function TokensPage() {
  return (
    <main id="main">
      <TokensScreen />
    </main>
  );
}
