import React, { Suspense, useEffect, useState } from 'react';

export type RenderMode = 'full' | 'lite' | 'static';

const LazyPortfolioCanvas = React.lazy(() =>
  import('./PortfolioCanvas').then((m) => ({ default: m.PortfolioCanvas }))
);

function detectRenderMode(): RenderMode {
  if (typeof window === 'undefined') return 'static';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'static';
  }
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
    deviceMemory?: number;
  };
  if (nav.connection?.saveData === true) return 'static';

  const probeCanvas = document.createElement('canvas');
  const gl = probeCanvas.getContext('webgl2', {
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) return 'static';

  let maxTex = 0;
  let renderer = '';
  try {
    maxTex = Number(gl.getParameter(gl.MAX_TEXTURE_SIZE) ?? 0);
    const dbg = gl.getExtension('WEBGL_debug_renderer_info');
    if (dbg) {
      renderer = String(gl.getParameter(dbg.UNMASKED_RENDERER_WEBGL) ?? '');
    }
  } finally {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }

  if (maxTex < 4096) return 'static';
  if (
    /swiftshader|llvmpipe|software|mesa|mali-4|mali-t|adreno \(tm\) [1-5]\d\d|powervr/i.test(
      renderer
    )
  ) {
    return 'static';
  }

  const isMobile =
    window.innerWidth < 900 || window.matchMedia('(pointer: coarse)').matches;
  if (!isMobile) return 'full';

  const isAppleMobile =
    /iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) ||
    /apple gpu/i.test(renderer);
  if (isAppleMobile && window.devicePixelRatio >= 2) {
    return 'lite';
  }

  const mem = nav.deviceMemory ?? 0;
  const cores = navigator.hardwareConcurrency ?? 0;
  const isHighTierGpu =
    /adreno \(tm\) [678]|immortalis|mali-g[6789]|xclipse|apple/i.test(renderer);

  if (cores >= 6 && (mem >= 6 || (mem >= 4 && isHighTierGpu))) {
    return 'lite';
  }
  return 'static';
}

const StaticDeskBackdrop: React.FC<{
  opacity: number;
  renderMode?: RenderMode;
}> = ({ opacity, renderMode }) => (
  <div
    className="fixed inset-0 z-0 overflow-hidden bg-[#0b0d0c] pointer-events-none"
    aria-hidden="true"
    {...(renderMode ? { 'data-render-mode': renderMode } : {})}
  >
    <div
      className="absolute inset-0 transition-opacity duration-100 ease-linear"
      style={{ opacity }}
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
  </div>
);

export const AdaptiveBackdrop: React.FC = () => {
  const [mode, setMode] = useState<RenderMode>(() => detectRenderMode());
  const [scrollY, setScrollY] = useState<number>(() =>
    typeof window !== 'undefined' ? window.scrollY : 0
  );

  useEffect(() => {
    const updateMode = () => setMode(detectRenderMode());
    window.addEventListener('resize', updateMode, { passive: true });
    return () => window.removeEventListener('resize', updateMode);
  }, []);

  useEffect(() => {
    if (mode === 'full') {
      setScrollY(0);
      return;
    }
    const onScroll = () => setScrollY(window.scrollY);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [mode]);

  const vh = typeof window !== 'undefined' ? Math.max(window.innerHeight, 1) : 844;
  const heroOpacity =
    mode === 'full' ? 1 : Math.max(0, Math.min(1, 1 - scrollY / (vh * 0.78)));
  const isHeroVisible = mode === 'full' || scrollY < vh * 0.95;

  if (mode === 'static') {
    return <StaticDeskBackdrop opacity={heroOpacity} renderMode="static" />;
  }

  return (
    <Suspense
      fallback={
        <StaticDeskBackdrop
          opacity={mode === 'lite' ? heroOpacity : 1}
          renderMode={mode}
        />
      }
    >
      <LazyPortfolioCanvas
        mode={mode}
        paused={mode === 'lite' && !isHeroVisible}
        opacity={mode === 'lite' ? heroOpacity : 1}
      />
    </Suspense>
  );
};
