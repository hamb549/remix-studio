import Link from "next/link";
import { ThemeToggle } from "@/components/theme-toggle";
import { UserMenu } from "@/components/auth/user-menu";

const links = [
  { href: "/", label: "Templates", showOnMobile: false },
  { href: "/add", label: "Add a site", showOnMobile: false },
  { href: "/brand", label: "Brand kit", showOnMobile: true },
  { href: "/remixes", label: "My remixes", showOnMobile: true },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 w-full max-w-[1400px] items-center justify-between gap-3 px-5 sm:px-8">
        <Link href="/" aria-label="Remix Studio home" className="group flex min-w-0 items-center gap-2.5">
          <span
            aria-hidden="true"
            className="size-2.5 shrink-0 rounded-full bg-accent transition-transform duration-300 group-hover:scale-125"
          />
          <span className="hidden truncate text-[15px] font-semibold tracking-[-0.02em] sm:inline">
            Remix Studio
          </span>
        </Link>

        <nav aria-label="Main" className="flex items-center gap-0.5 sm:gap-1.5">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`flex h-11 items-center rounded-full px-2.5 text-[13px] font-medium text-soft transition-colors hover:bg-panel hover:text-ink sm:px-3 ${
                link.showOnMobile ? "" : "hidden sm:flex"
              }`}
            >
              {link.label}
            </Link>
          ))}
          <span className="mx-1 hidden h-5 w-px bg-line sm:block" aria-hidden="true" />
          <ThemeToggle />
          <UserMenu />
        </nav>
      </div>
    </header>
  );
}
