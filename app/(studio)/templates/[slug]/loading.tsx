export default function TemplateLoading() {
  return (
    <main
      id="main"
      aria-busy="true"
      aria-label="Loading the template study"
      className="mx-auto w-full max-w-[1400px] px-5 pt-8 sm:px-8 sm:pt-10"
    >
      <div className="h-4 w-24 animate-pulse rounded bg-panel" />
      <div className="mt-7 border-b border-line pb-8">
        <div className="h-5 w-28 animate-pulse rounded-full bg-panel" />
        <div className="mt-5 h-11 w-2/3 max-w-sm animate-pulse rounded-lg bg-panel" />
        <div className="mt-4 h-4 w-full max-w-lg animate-pulse rounded bg-panel" />
      </div>

      <div className="mt-8 grid items-start gap-8 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] lg:gap-10">
        <div className="space-y-4">
          <div className="aspect-[16/10] animate-pulse rounded-card bg-panel" />
          <div className="h-40 animate-pulse rounded-card bg-panel" />
          <div className="h-32 animate-pulse rounded-card bg-panel" />
          <div className="h-28 animate-pulse rounded-card bg-panel" />
        </div>
        <div className="space-y-4">
          <div className="h-64 animate-pulse rounded-card bg-panel" />
          <div className="h-56 animate-pulse rounded-card bg-panel" />
          <div className="h-72 animate-pulse rounded-card bg-panel" />
        </div>
      </div>

      <div className="mt-14 h-72 animate-pulse rounded-card bg-panel" />
    </main>
  );
}
