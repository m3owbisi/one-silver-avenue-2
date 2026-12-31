import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import type { Feature } from '@/data/features';
import { pad } from '@/data/features';

interface FeatureViewProps {
  feature: Feature;
  index: number;
  total: number;
  onBack: () => void;
  onNext: () => void;
  onPrev: () => void;
  onPresent: () => void;
}

export default function FeatureView({
  feature,
  index,
  total,
  onBack,
  onNext,
  onPrev,
  onPresent,
}: FeatureViewProps) {
  const [imgIndex, setImgIndex] = useState(0);
  const images = feature.images;
  const totalImages = images.length;

  useEffect(() => {
    setImgIndex(0);
  }, [feature.id]);

  const nextImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setImgIndex((v) => (v + 1) % totalImages);
  };

  const prevImage = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    setImgIndex((v) => (v - 1 + totalImages) % totalImages);
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') {
        if (imgIndex < totalImages - 1) setImgIndex((v) => v + 1);
        else onNext();
      }
      if (e.key === 'ArrowLeft') {
        if (imgIndex > 0) setImgIndex((v) => v - 1);
        else onPrev();
      }
      if (e.key === 'Escape') onBack();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [imgIndex, totalImages, onNext, onPrev, onBack]);

  return (
    <div className="flex h-screen flex-col bg-charcoal text-ivory">
      <header className="flex items-center justify-between border-b border-charcoal-line px-6 py-4 sm:px-10">
        <button
          onClick={onBack}
          className="flex items-center gap-3 font-display text-[11px] uppercase tracking-[0.3em] text-ivory/60 transition-colors duration-300 hover:text-gold"
        >
          <ChevronLeft size={14} strokeWidth={1.5} />
          Overview
        </button>
        <p className="font-display text-lg tracking-[0.3em] text-ivory/80">
          ONE SILVER AVENUE
        </p>
        <button
          onClick={onPresent}
          className="border border-gold/40 px-4 py-2 font-display text-[11px] uppercase tracking-[0.25em] text-gold transition-colors duration-300 hover:bg-gold hover:text-charcoal"
        >
          Play
        </button>
      </header>

      <div className="relative flex flex-1 flex-col overflow-hidden lg:flex-row">
        <div className="relative min-h-[45vh] flex-1 overflow-hidden bg-charcoal-soft lg:min-h-0">
          {images.map((src, i) => (
            <img
              key={src}
              src={src}
              alt={`${feature.title} — image ${i + 1}`}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ease-out ${
                i === imgIndex ? 'opacity-100' : 'opacity-0'
              }`}
            />
          ))}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-charcoal/80 to-transparent lg:hidden" />

          <button
            onClick={prevImage}
            aria-label="Previous photograph"
            className="absolute left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-charcoal/50 text-ivory/80 backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold"
          >
            <ChevronLeft size={18} strokeWidth={1.25} />
          </button>
          <button
            onClick={nextImage}
            aria-label="Next photograph"
            className="absolute right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/20 bg-charcoal/50 text-ivory/80 backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold"
          >
            <ChevronRight size={18} strokeWidth={1.25} />
          </button>

          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-2">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={() => setImgIndex(i)}
                aria-label={`Go to photograph ${i + 1}`}
                className={`h-[3px] transition-all duration-500 ${
                  i === imgIndex ? 'w-8 bg-gold' : 'w-4 bg-ivory/30 hover:bg-ivory/60'
                }`}
              />
            ))}
          </div>

          <span className="absolute right-6 top-6 font-display text-sm tracking-widest text-ivory/70">
            {pad(imgIndex + 1)} / {pad(totalImages)}
          </span>
        </div>

        <aside className="flex w-full shrink-0 flex-col justify-between border-t border-charcoal-line px-8 py-8 lg:w-[380px] lg:border-l lg:border-t-0 xl:w-[440px]">
          <div key={feature.id} className="animate-fade-up">
            <p className="flex items-center gap-4 font-display text-[11px] uppercase tracking-[0.4em] text-gold">
              Feature {pad(index + 1)}
              <span className="h-px flex-1 bg-gold/30" />
              <span className="text-ivory/40">{pad(total)}</span>
            </p>
            <h2 className="mt-6 font-display text-4xl font-light uppercase leading-[1.1] xl:text-5xl">
              {feature.title}
            </h2>
            <p className="mt-6 text-sm font-light leading-[1.7] text-ivory/65">
              {feature.tagline}
            </p>
          </div>

          <div className="mt-10 flex items-center justify-between gap-4 border-t border-charcoal-line pt-6">
            <button
              onClick={onPrev}
              className="group flex items-center gap-3 font-display text-[11px] uppercase tracking-[0.25em] text-ivory/50 transition-colors duration-300 hover:text-gold"
            >
              <ChevronLeft size={14} strokeWidth={1.5} />
              Previous
            </button>
            <button
              onClick={onNext}
              className="group flex items-center gap-3 font-display text-[11px] uppercase tracking-[0.25em] text-ivory/50 transition-colors duration-300 hover:text-gold"
            >
              Next
              <ChevronRight size={14} strokeWidth={1.5} />
            </button>
          </div>
        </aside>
      </div>
    </div>
  );
}
