import React, { Suspense, useEffect, useState } from 'react';

const LazyPortfolioCanvas = React.lazy(() =>
  import('./PortfolioCanvas').then((m) => ({ default: m.PortfolioCanvas }))
);

function shouldLoad3D(): boolean {
  if (typeof window === 'undefined') return false;
  if (window.innerWidth < 900) return false;
  if (window.matchMedia('(pointer: coarse)').matches) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return false;
  }
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return false;
  return true;
}

const StaticDeskBackdrop: React.FC = () => (
  <div
    className="fixed inset-0 z-0 overflow-hidden bg-[#0b0d0c]"
    aria-hidden="true"
  >
    <img
      src="./desk-backdrop.webp"
      alt=""
      loading="eager"
      decoding="async"
      className="h-full w-full object-cover object-center opacity-80"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-[#0b0d0c]/30 via-[#0b0d0c]/55 to-[#0b0d0c]" />
  </div>
);

export const AdaptiveBackdrop: React.FC = () => {
  const [enable3D, setEnable3D] = useState<boolean>(() => shouldLoad3D());

  useEffect(() => {
    const update = () => {
      if (shouldLoad3D()) {
        setEnable3D(true);
      } else if (window.innerWidth < 900) {
        setEnable3D(false);
      }
    };
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  if (!enable3D) {
    return <StaticDeskBackdrop />;
  }

  return (
    <Suspense fallback={<StaticDeskBackdrop />}>
      <LazyPortfolioCanvas />
    </Suspense>
  );
};
