export default function Loading() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="relative min-h-screen flex items-center justify-center bg-[#080200] overflow-hidden"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-[360px] opacity-[0.08] mix-blend-screen"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 0%, #C9A84C 0%, transparent 65%)",
        }}
      />

      <div className="relative flex flex-col items-center gap-5">
        <div
          aria-hidden
          className="h-10 w-10 rounded-full border-[2.5px] border-[#C9A84C]/15 border-t-[#C9A84C] animate-spin motion-reduce:animate-none"
        />
        <p className="text-[11px] font-semibold tracking-[0.32em] uppercase text-[#C9A84C]/70 font-mono">
          <span className="text-[#C9A84C]/50">[</span> Chargement
          <span className="text-white/30"> · </span>
          <span lang="mg">Ampiandraso</span>{" "}
          <span className="text-[#C9A84C]/50">]</span>
        </p>
      </div>

      <span className="sr-only">Chargement en cours</span>
    </div>
  )
}
