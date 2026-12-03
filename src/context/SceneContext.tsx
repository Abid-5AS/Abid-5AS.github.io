import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import {
  DEFAULT_CAMERA_SETTINGS,
  DESK_HOTSPOTS,
  PROJECTS,
} from '../data/portfolio';
import {
  CameraSettings,
  DeskObjectId,
  ProjectCategory,
  ProjectItem,
} from '../types/portfolio';

export interface HoveredProjectTarget {
  id: string;
  anchor: [number, number, number];
  accent: string;
}

interface SceneContextValue {
  cameraSettings: CameraSettings;
  toggleFocusMode: () => void;
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  hoveredProjectRef: React.MutableRefObject<HoveredProjectTarget | null>;
  hoveredProjectId: string | null;
  setHoveredProject: (project: ProjectItem | null) => void;
  activeProjectFilter: 'all' | ProjectCategory;
  setActiveProjectFilter: (filter: 'all' | ProjectCategory) => void;
  focusedDeskObject: DeskObjectId | null;
  hoveredDeskObject: DeskObjectId | null;
  setHoveredDeskObject: (obj: DeskObjectId | null) => void;
  triggerDeskObject: (obj: DeskObjectId) => void;
  returnToDesk: () => void;
}

const SceneContext = createContext<SceneContextValue | null>(null);

export const SceneProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [cameraSettings, setCameraSettings] = useState<CameraSettings>(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    return {
      ...DEFAULT_CAMERA_SETTINGS,
      cursorFollow: !prefersReduced,
    };
  });

  const [hoveredProjectId, setHoveredProjectId] = useState<string | null>(null);
  const [activeProjectFilter, setActiveProjectFilter] = useState<
    'all' | ProjectCategory
  >('all');
  const [focusedDeskObject, setFocusedDeskObject] =
    useState<DeskObjectId | null>(null);
  const [hoveredDeskObject, setHoveredDeskObject] =
    useState<DeskObjectId | null>(null);

  const scrollProgressRef = useRef(0);
  const pointerRef = useRef({ x: 0, y: 0 });
  const hoveredProjectRef = useRef<HoveredProjectTarget | null>(null);
  const scrollTimerRef = useRef<number | null>(null);
  const clearFocusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      scrollProgressRef.current = Math.min(
        1,
        Math.max(0, window.scrollY / maxScroll)
      );
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (window.innerWidth === 0 || window.innerHeight === 0) return;
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      window.removeEventListener('pointermove', handlePointerMove);
      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      if (clearFocusTimerRef.current) {
        window.clearTimeout(clearFocusTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    document.body.style.cursor = hoveredDeskObject ? 'pointer' : 'auto';
    return () => {
      document.body.style.cursor = 'auto';
    };
  }, [hoveredDeskObject]);

  const toggleFocusMode = useCallback(() => {
    setCameraSettings((prev) => ({ ...prev, focusMode: !prev.focusMode }));
  }, []);

  const setHoveredProject = useCallback((project: ProjectItem | null) => {
    if (!project) {
      hoveredProjectRef.current = null;
      setHoveredProjectId(null);
      return;
    }
    hoveredProjectRef.current = {
      id: project.id,
      anchor: project.anchor3D,
      accent: project.accentHex,
    };
    setHoveredProjectId(project.id);
  }, []);

  const returnToDesk = useCallback(() => {
    setFocusedDeskObject(null);
    const deskEl = document.getElementById('desk');
    if (deskEl) {
      deskEl.scrollIntoView({
        behavior: cameraSettings.focusMode ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  }, [cameraSettings.focusMode]);

  const triggerDeskObject = useCallback(
    (obj: DeskObjectId) => {
      const hotspot = DESK_HOTSPOTS[obj];
      setActiveProjectFilter(hotspot.category);
      setFocusedDeskObject(obj);

      const firstMatch = PROJECTS.find((p) => p.category === hotspot.category);
      if (firstMatch) {
        hoveredProjectRef.current = {
          id: firstMatch.id,
          anchor: firstMatch.anchor3D,
          accent: firstMatch.accentHex,
        };
        setHoveredProjectId(firstMatch.id);
      }

      if (scrollTimerRef.current) window.clearTimeout(scrollTimerRef.current);
      if (clearFocusTimerRef.current) {
        window.clearTimeout(clearFocusTimerRef.current);
      }

      const scrollToProjects = () => {
        const targetEl = document.getElementById('projects');
        if (targetEl) {
          targetEl.scrollIntoView({
            behavior: cameraSettings.focusMode ? 'auto' : 'smooth',
            block: 'start',
          });
        }
      };

      if (cameraSettings.focusMode) {
        scrollToProjects();
        setFocusedDeskObject(null);
        return;
      }

      // Brief focus zoom on the clicked desk prop before smooth scroll handoff
      scrollTimerRef.current = window.setTimeout(scrollToProjects, 360);
      clearFocusTimerRef.current = window.setTimeout(() => {
        setFocusedDeskObject(null);
      }, 950);
    },
    [cameraSettings.focusMode]
  );

  const value = useMemo<SceneContextValue>(
    () => ({
      cameraSettings,
      toggleFocusMode,
      scrollProgressRef,
      pointerRef,
      hoveredProjectRef,
      hoveredProjectId,
      setHoveredProject,
      activeProjectFilter,
      setActiveProjectFilter,
      focusedDeskObject,
      hoveredDeskObject,
      setHoveredDeskObject,
      triggerDeskObject,
      returnToDesk,
    }),
    [
      cameraSettings,
      toggleFocusMode,
      hoveredProjectId,
      setHoveredProject,
      activeProjectFilter,
      focusedDeskObject,
      hoveredDeskObject,
      triggerDeskObject,
      returnToDesk,
    ]
  );

  return (
    <SceneContext.Provider value={value}>{children}</SceneContext.Provider>
  );
};

export function useScene(): SceneContextValue {
  const ctx = useContext(SceneContext);
  if (!ctx) {
    throw new Error('useScene must be used inside a SceneProvider');
  }
  return ctx;
}
