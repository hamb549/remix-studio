export default function HomeLoading() {
  return (
    <main id="main" aria-busy="true" aria-label="Loading the template gallery">
      <section className="mx-auto w-full max-w-[1400px] px-5 pt-16 sm:px-8 sm:pt-24">
        <div className="h-3 w-32 animate-pulse rounded-full bg-panel" />
        <div className="mt-6 space-y-3">
          <div className="h-12 w-full max-w-2xl animate-pulse rounded-lg bg-panel" />
          <div className="h-12 w-3/4 max-w-xl animate-pulse rounded-lg bg-panel" />
        </div>
        <div className="mt-6 space-y-2">
          <div className="h-4 w-full max-w-xl animate-pulse rounded bg-panel" />
          <div className="h-4 w-2/3 max-w-md animate-pulse rounded bg-panel" />
        </div>
        <div className="mt-10 flex gap-3 border-t border-line pt-6">
          <div className="h-4 w-24 animate-pulse rounded bg-panel" />
          <div className="h-4 w-24 animate-pulse rounded bg-panel" />
          <div className="h-4 w-24 animate-pulse rounded bg-panel" />
        </div>
      </section>

      <div className="mt-12 border-y border-line py-4 sm:mt-16">
        <div className="mx-auto flex w-full max-w-[1400px] gap-2 px-5 sm:px-8">
          {Array.from({ length: 7 }).map((_, index) => (
            <div
              key={index}
              className="h-9 w-20 animate-pulse rounded-full bg-panel"
              style={{ animationDelay: `${index * 60}ms` }}
            />
          ))}
        </div>
      </div>

      <div className="mx-auto grid w-full max-w-[1400px] grid-cols-1 gap-x-6 gap-y-10 px-5 pt-8 sm:grid-cols-2 sm:px-8 xl:grid-cols-3">
        {Array.from({ length: 6 }).map((_, index) => (
          <div key={index}>
            <div className="aspect-[16/10] animate-pulse rounded-card bg-panel" />
            <div className="mt-4 h-4 w-1/2 animate-pulse rounded bg-panel" />
            <div className="mt-3 h-3 w-3/4 animate-pulse rounded bg-panel" />
          </div>
        ))}
      </div>
    </main>
  );
}
