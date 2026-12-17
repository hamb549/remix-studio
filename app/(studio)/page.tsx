import { Gallery } from "@/components/gallery";
import { PendingQueue } from "@/components/queue/pending-queue";
import { getGallery } from "@/lib/data";

export default async function HomePage() {
  const { templates, categories } = await getGallery();
  const sectionTotal = templates.reduce((total, item) => total + item.sectionCount, 0);

  return (
    <main id="main">
      <section className="mx-auto w-full max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24">
        <p className="text-[13px] font-medium uppercase tracking-[0.16em] text-soft">
          Template library
        </p>
        <h1 className="display mt-5 max-w-[18ch] text-[44px] sm:text-[64px] lg:text-[78px]">
          Study real sites. Remix them for your brand.
        </h1>
        <p className="mt-6 max-w-[52ch] text-[17px] leading-7 text-soft">
          Every template is a full design-system teardown: exact type sizes, colours,
          motion timings and copy, ready to remix in your own brand.
        </p>

        <dl className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-6 text-sm">
          <div className="flex items-baseline gap-2">
            <dt className="text-soft">Templates</dt>
            <dd className="font-semibold tabular-nums">{templates.length}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-soft">Categories</dt>
            <dd className="font-semibold tabular-nums">{categories.length}</dd>
          </div>
          <div className="flex items-baseline gap-2">
            <dt className="text-soft">Sections studied</dt>
            <dd className="font-semibold tabular-nums">{sectionTotal}</dd>
          </div>
        </dl>
      </section>

      <PendingQueue />

      <div className="mt-12 sm:mt-16">
        <Gallery templates={templates} categories={categories} />
      </div>
    </main>
  );
}
