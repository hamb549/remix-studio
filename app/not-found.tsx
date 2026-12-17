import Link from "next/link";

export default function NotFound() {
  return (
    <main
      id="main"
      className="mx-auto flex w-full max-w-[1400px] flex-col items-start px-5 py-24 sm:px-8"
    >
      <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-soft">
        404
      </p>
      <h1 className="display mt-4 text-[40px] sm:text-[56px]">
        That template is not in the library.
      </h1>
      <p className="mt-4 max-w-[46ch] text-[16px] leading-7 text-soft">
        The study may have moved, or the link is wrong. The gallery has every
        template that exists.
      </p>
      <Link
        href="/"
        className="mt-7 inline-flex h-11 items-center rounded-full bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-accent hover:text-accent-contrast"
      >
        Back to the gallery
      </Link>
    </main>
  );
}
