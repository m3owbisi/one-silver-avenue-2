import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Maximize2, Minimize2, Pause, Play, X } from 'lucide-react';
import { features, pad } from '@/data/features';

const SLIDE_INTERVAL_MS = 4000;

interface PresentationProps {
  startIndex: number;
  onExit: (featureId: string | null) => void;
}

export default function Presentation({ startIndex, onExit }: PresentationProps) {
  const [index, setIndex] = useState(startIndex);
  const [imgIndex, setImgIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(Boolean(document.fullscreenElement));
  const feature = features[index];
  const images = feature.images;

  useEffect(() => {
    const onFullscreenChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const goTo = useCallback((next: number) => {
    setIndex((next + features.length) % features.length);
    setImgIndex(0);
  }, []);

  const nextFeature = useCallback(() => goTo(index + 1), [goTo, index]);
  const prevFeature = useCallback(() => goTo(index - 1), [goTo, index]);

  const cycleImage = useCallback(() => {
    if (imgIndex < images.length - 1) setImgIndex((v) => v + 1);
    else nextFeature();
  }, [imgIndex, images.length, nextFeature]);

  const backImage = useCallback(() => {
    if (imgIndex > 0) setImgIndex((v) => v - 1);
    else prevFeature();
  }, [imgIndex, prevFeature]);

  // Preload the next feature's slides so transitions never flash blank.
  useEffect(() => {
    const nextImages = features[(index + 1) % features.length].images;
    nextImages.forEach((src) => {
      const preload = new Image();
      preload.src = src;
    });
  }, [index]);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setTimeout(cycleImage, SLIDE_INTERVAL_MS);
    return () => window.clearTimeout(timer);
  }, [isPlaying, index, imgIndex, cycleImage]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight') cycleImage();
      if (e.key === 'ArrowLeft') backImage();
      if (e.key === ' ') {
        e.preventDefault();
        setIsPlaying((v) => !v);
      }
      if (e.key === 'Escape') onExit(null);
      if (e.key === 'ArrowUp') goTo(index + 1);
      if (e.key === 'ArrowDown') goTo(index - 1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [cycleImage, backImage, onExit, goTo, index]);

  return (
    <div className="group relative h-screen w-screen overflow-hidden bg-black text-ivory">
      {images.map((src, i) => (
        <img
          key={src}
          src={src}
          alt={`${feature.title} — image ${i + 1}`}
          loading="eager"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ease-out ${
            i === imgIndex ? 'opacity-100' : 'opacity-0'
          }`}
        />
      ))}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/10 to-black/40" />

      <button
        onClick={backImage}
        aria-label="Previous photograph"
        className="absolute left-5 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-black/30 text-ivory/85 opacity-0 backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold group-hover:opacity-100"
      >
        <ChevronLeft size={20} strokeWidth={1.25} />
      </button>
      <button
        onClick={cycleImage}
        aria-label="Next photograph"
        className="absolute right-5 top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-black/30 text-ivory/85 opacity-0 backdrop-blur-sm transition-all duration-300 hover:border-gold hover:text-gold group-hover:opacity-100"
      >
        <ChevronRight size={20} strokeWidth={1.25} />
      </button>

      <div
        key={feature.id}
        className="absolute bottom-0 left-0 z-10 w-full px-8 pb-14 animate-fade-up sm:px-16"
      >
        <p className="font-display text-[11px] uppercase tracking-[0.45em] text-gold">
          {pad(index + 1)} — {pad(features.length)}
        </p>
        <h2 className="mt-4 max-w-3xl font-display text-4xl font-light uppercase leading-[1.08] sm:text-5xl lg:text-6xl">
          {feature.title}
        </h2>
        <p className="mt-4 max-w-xl text-sm font-light leading-[1.7] text-ivory/75 sm:text-base">
          {feature.tagline}
        </p>
        <div className="mt-6 flex items-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              onClick={() => setImgIndex(i)}
              aria-label={`Go to photograph ${i + 1}`}
              className={`h-[3px] transition-all duration-500 ${
                i === imgIndex ? 'w-10 bg-gold' : 'w-5 bg-ivory/35 hover:bg-ivory/70'
              }`}
            />
          ))}
        </div>
      </div>

      <div
        className={`absolute right-6 top-6 z-10 flex items-center gap-2 transition-opacity duration-300 group-hover:opacity-100 ${
          isPlaying ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <button
          onClick={() => setIsPlaying((v) => !v)}
          aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-black/30 text-ivory/85 backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold"
        >
          {isPlaying ? <Pause size={15} strokeWidth={1.5} /> : <Play size={15} strokeWidth={1.5} />}
        </button>
        <button
          onClick={() => onExit(feature.id)}
          aria-label="Exit presentation"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-black/30 text-ivory/85 backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold"
        >
          <X size={16} strokeWidth={1.5} />
        </button>
        <button
          onClick={() => {
            if (document.fullscreenElement) document.exitFullscreen();
            else document.documentElement.requestFullscreen();
          }}
          aria-label={isFullscreen ? 'Exit full screen' : 'Enter full screen'}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-ivory/25 bg-black/30 text-ivory/85 backdrop-blur-sm transition-colors duration-300 hover:border-gold hover:text-gold"
        >
          {isFullscreen ? (
            <Minimize2 size={16} strokeWidth={1.5} />
          ) : (
            <Maximize2 size={16} strokeWidth={1.5} />
          )}
        </button>
      </div>

      <div className="absolute left-1/2 top-6 z-10 flex -translate-x-1/2 items-center gap-1 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        {features.map((f, i) => (
          <button
            key={f.id}
            onClick={() => goTo(i)}
            aria-label={`Go to ${f.title}`}
            className={`h-[3px] w-6 transition-all duration-400 ${
              i === index ? 'bg-gold' : 'bg-ivory/30 hover:bg-ivory/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
