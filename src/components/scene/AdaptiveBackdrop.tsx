import React, { Suspense, useEffect, useState } from 'react';

export type RenderMode = 'full' | 'static';

const LazyPortfolioCanvas = React.lazy(() =>
  import('./PortfolioCanvas').then((m) => ({ default: m.PortfolioCanvas }))
);

let cachedWebGLCapable: boolean | null = null;

function hasCapableWebGL2(): boolean {
  if (cachedWebGLCapable !== null) return cachedWebGLCapable;

  const probeCanvas = document.createElement('canvas');
  const gl = probeCanvas.getContext('webgl2', {
    failIfMajorPerformanceCaveat: true,
  });
  if (!gl) {
    cachedWebGLCapable = false;
    return false;
  }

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

  if (maxTex < 4096) {
    cachedWebGLCapable = false;
    return false;
  }
  if (
    /swiftshader|llvmpipe|software|mesa|mali-4|mali-t|adreno \(tm\) [1-5]\d\d|powervr/i.test(
      renderer
    )
  ) {
    cachedWebGLCapable = false;
    return false;
  }

  cachedWebGLCapable = true;
  return true;
}

function detectRenderMode(): RenderMode {
  if (typeof window === 'undefined') return 'static';
  if (window.innerWidth < 900) return 'static';
  if (window.matchMedia('(pointer: coarse)').matches) return 'static';
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    return 'static';
  }
  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData === true) return 'static';

  return hasCapableWebGL2() ? 'full' : 'static';
}

const StaticDeskBackdrop: React.FC = () => (
  <div
    className="absolute inset-x-0 top-0 h-[100svh] z-0 overflow-hidden bg-[#0b0d0c] pointer-events-none"
    aria-hidden="true"
    data-render-mode="static"
  >
    <img
      src="./desk-backdrop.webp"
      alt=""
      loading="eager"
      decoding="async"
      fetchPriority="high"
      className="h-full w-full object-cover object-[56%_center] opacity-90"
    />
    <div className="absolute inset-0 bg-gradient-to-b from-[#0b0d0c]/35 via-transparent to-[#0b0d0c]" />
  </div>
);

export const AdaptiveBackdrop: React.FC = () => {
  const [mode, setMode] = useState<RenderMode>('static');

  useEffect(() => {
    const evaluate = () => setMode(detectRenderMode());

    const win = window as Window & {
      requestIdleCallback?: (
        cb: IdleRequestCallback,
        opts?: IdleRequestOptions
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    let idleId: number | null = null;
    let timeoutId: number | null = null;
    if (typeof win.requestIdleCallback === 'function') {
      idleId = win.requestIdleCallback(evaluate, { timeout: 600 });
    } else {
      timeoutId = window.setTimeout(evaluate, 120);
    }

    let resizeTimer: number | null = null;
    const onResize = () => {
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(evaluate, 150);
    };

    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      if (idleId !== null && typeof win.cancelIdleCallback === 'function') {
        win.cancelIdleCallback(idleId);
      }
      if (timeoutId !== null) window.clearTimeout(timeoutId);
      if (resizeTimer !== null) window.clearTimeout(resizeTimer);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  if (mode === 'static') {
    return <StaticDeskBackdrop />;
  }

  return (
    <Suspense fallback={<StaticDeskBackdrop />}>
      <LazyPortfolioCanvas />
    </Suspense>
  );
};
