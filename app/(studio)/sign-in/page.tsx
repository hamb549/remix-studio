import type { Metadata } from "next";
import { SignInScreen } from "@/components/auth/sign-in-screen";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in with an email link to save kits and remixes to the cloud.",
};

export default async function SignInPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  return (
    <main id="main">
      <SignInScreen next={next && next.startsWith("/") ? next : "/remixes"} />
    </main>
  );
}
