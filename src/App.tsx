import { useCallback, useEffect, useState } from 'react';
import Overview from '@/components/Overview';
import FeatureView from '@/components/FeatureView';
import Presentation from '@/components/Presentation';
import { features } from '@/data/features';

type View = 'overview' | 'feature' | 'presentation';

export default function App() {
  const [view, setView] = useState<View>('overview');
  const [activeId, setActiveId] = useState<string | null>(null);
  const [presentationStart, setPresentationStart] = useState(0);

  const openFeature = useCallback((id: string) => {
    setActiveId(id);
    setView('feature');
  }, []);

  const backToOverview = useCallback(() => {
    setView('overview');
    window.scrollTo({ top: 0 });
  }, []);

  const startPresentation = useCallback(
    (fromFeature: boolean) => {
      const idx = fromFeature && activeId ? features.findIndex((f) => f.id === activeId) : 0;
      setPresentationStart(Math.max(0, idx));
      setView('presentation');
    },
    [activeId]
  );

  const exitPresentation = useCallback(
    (featureId: string | null) => {
      if (featureId) {
        setActiveId(featureId);
        setView('feature');
      } else {
        setView('overview');
      }
    },
    []
  );

  useEffect(() => {
    if (view !== 'feature') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') backToOverview();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [view, backToOverview]);

  const activeIndex = Math.max(
    0,
    features.findIndex((f) => f.id === activeId)
  );

  if (view === 'presentation') {
    return (
      <Presentation startIndex={presentationStart} onExit={exitPresentation} />
    );
  }

  if (view === 'feature' && activeId) {
    const feature = features[activeIndex];
    return (
      <FeatureView
        feature={feature}
        index={activeIndex}
        total={features.length}
        onBack={backToOverview}
        onNext={() => openFeature(features[(activeIndex + 1) % features.length].id)}
        onPrev={() =>
          openFeature(features[(activeIndex - 1 + features.length) % features.length].id)
        }
        onPresent={() => startPresentation(true)}
      />
    );
  }

  return (
    <Overview
      onOpen={openFeature}
      onPreview={setActiveId}
      onPresent={() => startPresentation(false)}
      activeId={activeId}
    />
  );
}
