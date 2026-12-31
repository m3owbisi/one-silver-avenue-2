import { features, pad, thumb } from '@/data/features';

interface OverviewProps {
  onOpen: (id: string) => void;
  onPreview: (id: string) => void;
  onPresent: () => void;
  activeId: string | null;
}

export default function Overview({ onOpen, onPreview, onPresent, activeId }: OverviewProps) {
  return (
    <div className="min-h-screen bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-6 py-10 sm:px-10 lg:px-14">
        <header className="animate-fade-in">
          <div className="flex items-center justify-between border-b border-charcoal-line pb-6">
            <div className="flex items-baseline gap-3">
              <span className="font-display text-xl font-light tracking-[0.35em] text-ivory">OSA</span>
              <span className="h-px w-8 bg-gold/60" />
              <span className="font-display text-[11px] uppercase tracking-[0.4em] text-gold">Bhiwandi</span>
            </div>
            <button
              onClick={onPresent}
              className="group flex items-center gap-2 border border-gold/40 px-4 py-2 font-display text-[11px] uppercase tracking-[0.25em] text-gold transition-colors duration-300 hover:bg-gold hover:text-charcoal"
            >
              Presentation Mode
            </button>
          </div>

          <div className="grid gap-6 py-12 sm:grid-cols-2 sm:items-end">
            <div>
              <p className="font-display text-[11px] uppercase tracking-[0.45em] text-gold">
                Luxury Residences
              </p>
              <h1 className="mt-4 font-display text-5xl font-light uppercase leading-[1.05] sm:text-6xl lg:text-7xl">
                One Silver
                <br />
                <span className="italic text-gold">Avenue</span>
              </h1>
            </div>
            <p className="max-w-md text-sm font-light leading-relaxed text-ivory/60 sm:justify-self-end sm:text-right">
              Nine defining features of the tallest address in Bhiwandi. Hover to
              preview, click to explore, or press Play to begin the full presentation.
            </p>
          </div>
        </header>

        <main className="pb-8">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-3">
            {features.map((f, i) => {
              const isActive = activeId === f.id;
              return (
                <button
                  key={f.id}
                  onMouseEnter={() => onPreview(f.id)}
                  onClick={() => onOpen(f.id)}
                  className={`group relative overflow-hidden border text-left transition-all duration-500 ${
                    isActive
                      ? 'border-gold shadow-[0_0_40px_rgba(200,164,95,0.15)]'
                      : 'border-charcoal-line hover:border-gold/50'
                  }`}
                >
                  <div className="relative aspect-[4/3] overflow-hidden bg-charcoal-soft">
                    <img
                      src={thumb(f.images[0])}
                      alt={f.title}
                      loading="lazy"
                      className="h-full w-full object-cover opacity-80 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/30 to-transparent" />
                    <span className="absolute left-4 top-4 font-display text-sm text-gold/90">
                      {pad(i + 1)}
                    </span>
                  </div>
                  <div className="border-t border-charcoal-line bg-charcoal-soft/80 px-4 py-4">
                    <p className="font-display text-lg font-normal uppercase leading-tight text-ivory">
                      {f.title}
                    </p>
                    <p className="mt-1 font-display text-[11px] uppercase tracking-[0.2em] text-ivory/35">
                      View Feature →
                    </p>
                  </div>
                  {isActive && <span className="absolute inset-0 ring-1 ring-inset ring-gold" />}
                </button>
              );
            })}
          </div>
        </main>
      </div>
    </div>
  );
}
