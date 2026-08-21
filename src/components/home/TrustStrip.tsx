const stats = [
  { value: "480+", label: "Projects delivered" },
  { value: "1.9M", label: "Sq. ft. executed" },
  { value: "18", label: "Years in practice" },
  { value: "96%", label: "On-time handover" },
];

const clients = [
  "MERIDIAN GROUP",
  "ASHWIN REALTY",
  "NORTHFIELD HOTELS",
  "LUMEN RETAIL",
  "VERTEX OFFICES",
  "SAROVAR ESTATES",
];

export function TrustStrip() {
  return (
    <section className="border-b border-border bg-background">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-6 md:px-12">
        <div
          data-reveal
          data-reveal-group
          className="grid grid-cols-2 items-stretch gap-x-6 gap-y-8 border-y border-border py-8 sm:gap-y-10 sm:py-10 md:grid-cols-4"
        >
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex min-w-0 flex-col justify-between px-0 md:px-10 ${
                i === 0 ? "md:pl-0" : "md:border-l md:border-border"
              }`}
            >
              <p className="font-serif text-4xl leading-none text-foreground sm:text-5xl md:text-6xl">
                {s.value}
              </p>
              <p className="mt-3 text-[10px] leading-[1.5] tracking-[0.2em] text-muted-foreground uppercase sm:mt-4 sm:text-[11px] sm:tracking-[0.24em]">
                {s.label}
              </p>
            </div>
          ))}
        </div>

        <div
          data-reveal
          data-reveal-group
          className="flex flex-wrap items-center gap-x-6 gap-y-4 py-8 sm:gap-x-12 sm:gap-y-6 sm:py-9"
        >
          <span className="w-full text-[10px] leading-none tracking-[0.3em] text-accent uppercase sm:w-auto">
            Trusted by
          </span>
          {clients.map((c) => (
            <span
              key={c}
              className="text-[10px] leading-none tracking-[0.2em] text-muted-foreground uppercase sm:text-[11px] sm:tracking-[0.24em]"
            >
              {c}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
