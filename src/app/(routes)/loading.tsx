export default function Loading() {
  return (
    <main aria-label="Loading page" aria-busy="true" className="mx-auto min-h-[70vh] max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col items-center justify-center gap-5 rounded-[2rem] border border-amber-100 bg-white/80 px-6 py-16 text-center shadow-sm">
        <div role="status" className="size-12 animate-spin rounded-full border-4 border-amber-100 border-t-amber-500 motion-reduce:animate-none" />
        <p className="font-semibold text-slate-700">Loading your Freebie finds…</p>
        <span className="sr-only">Please wait while the page loads.</span>
      </div>
    </main>
  );
}
