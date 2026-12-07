import React, { useEffect, useMemo, useRef } from 'react';
import { ThreeEvent, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useScene } from '../../context/SceneContext';
import { DeskObjectId } from '../../types/portfolio';
import { NormalizedGLB } from './NormalizedGLB';

function createGalleryPrintTexture(
  mood: 'horizon' | 'monsoon'
): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 768;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    // Matte archival darkroom paper border
    ctx.fillStyle = '#141816';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Inner archival print field
    const pad = 64;
    const w = canvas.width - pad * 2;
    const h = canvas.height - pad * 2;
    const cx = canvas.width / 2;

    const grad = ctx.createLinearGradient(pad, pad, pad, pad + h);
    if (mood === 'horizon') {
      grad.addColorStop(0, '#0c1412');
      grad.addColorStop(0.55, '#12211d');
      grad.addColorStop(1, '#090e0c');
    } else {
      grad.addColorStop(0, '#14110e');
      grad.addColorStop(0.55, '#1f1812');
      grad.addColorStop(1, '#0a0b0a');
    }
    ctx.fillStyle = grad;
    ctx.fillRect(pad, pad, w, h);

    // Subtle soft radial glow inside mat
    const accent = mood === 'horizon' ? '#6ee7b7' : '#f59e0b';
    const glow = ctx.createRadialGradient(cx, canvas.height * 0.44, 24, cx, canvas.height * 0.44, w * 0.48);
    glow.addColorStop(0, mood === 'horizon' ? 'rgba(110, 231, 183, 0.12)' : 'rgba(245, 158, 11, 0.12)');
    glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = glow;
    ctx.fillRect(pad, pad, w, h);

    // Double hairline mat frame
    ctx.strokeStyle = 'rgba(226, 220, 206, 0.16)';
    ctx.lineWidth = 2;
    ctx.strokeRect(pad, pad, w, h);
    ctx.strokeStyle = 'rgba(226, 220, 206, 0.06)';
    ctx.strokeRect(pad + 18, pad + 18, w - 36, h - 36);

    // Top thin accent rule
    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.72;
    ctx.fillRect(cx - 44, canvas.height * 0.28, 88, 3);
    ctx.globalAlpha = 1;

    // Centered archival verse typography
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#f3f1eb';
    ctx.font = 'italic 56px "Instrument Serif", Georgia, serif';

    if (mood === 'horizon') {
      ctx.fillText('“So, surely with', cx, canvas.height * 0.42);
      ctx.fillText('hardship comes ease.”', cx, canvas.height * 0.52);
    } else {
      ctx.fillText('“My Lord! Increase', cx, canvas.height * 0.42);
      ctx.fillText('me in knowledge.”', cx, canvas.height * 0.52);
    }

    // Bottom thin divider + citation
    ctx.fillStyle = 'rgba(226, 220, 206, 0.18)';
    ctx.fillRect(cx - 32, canvas.height * 0.63, 64, 2);

    ctx.fillStyle = accent;
    ctx.globalAlpha = 0.85;
    ctx.font = '600 22px monospace';
    ctx.fillText(
      mood === 'horizon' ? 'QURAN · 94:5' : 'QURAN · 20:114',
      cx,
      canvas.height * 0.69
    );
    ctx.globalAlpha = 1;
    ctx.textAlign = 'start';
    ctx.textBaseline = 'alphabetic';
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

interface WallFocusSpec {
  eyebrow: string;
  headline: string;
  accent: string;
  rows: { label: string; value: string }[];
}

const WALL_FOCUS_DATA: Record<'default' | DeskObjectId, WallFocusSpec> = {
  default: {
    eyebrow: 'STATUS · OPEN TO WORK',
    headline: 'Available for Software Engineering Roles',
    accent: '#34d399',
    rows: [
      { label: 'BASED IN', value: 'Sirajganj, Bangladesh (UTC+6)' },
      { label: 'ENGAGEMENT', value: 'Dhaka · Remote · Relocation · Ethical Teams' },
      { label: 'CORE STACK', value: 'Kotlin Multiplatform · Next.js · SQL · Applied NLP' },
    ],
  },
  smartphone: {
    eyebrow: '01 · DESK FOCUS · PHONE -> MOBILE',
    headline: 'Dua-Companion & Sakinah (KMP)',
    accent: '#34d399',
    rows: [
      { label: 'ARCHITECTURE', value: 'Shared Kotlin core for Android & iOS' },
      { label: 'DESIGN', value: 'Material 3 Expressive · iOS Liquid Glass' },
      { label: 'PRIVACY', value: 'SQLCipher encryption & SM-2 spaced repetition' },
    ],
  },
  laptop: {
    eyebrow: '02 · DESK FOCUS · LAPTOP -> WEB',
    headline: 'CDBL LMS · AR Fashion · Task Tree',
    accent: '#38bdf8',
    rows: [
      { label: 'ENTERPRISE', value: 'CDBL Leave System (Next.js / Prisma / RBAC)' },
      { label: 'CLIENT WEB', value: 'AR Fashion & Sports (WordPress + WooCommerce)' },
      { label: 'FULL-STACK', value: 'Task Tree MERN (Kanban, OAuth & AI)' },
    ],
  },
  pc: {
    eyebrow: '03 · DESK FOCUS · PC TOWER -> AI & ML',
    headline: 'BugSum-Qwen-7B & NeuralTriage',
    accent: '#a78bfa',
    rows: [
      { label: 'THESIS MODELS', value: '4× Qwen2.5-Coder-7B (QLoRA / DPO / SimPO)' },
      { label: 'RESEARCH', value: 'Reference-free candidate selection for bugs' },
      { label: 'TOOLING', value: 'Local-first evidence extraction & reranking' },
    ],
  },
  camera: {
    eyebrow: '04 · DESK FOCUS · SONY A6700 -> PHOTO',
    headline: 'Different Angle · Field Photography',
    accent: '#fb923c',
    rows: [
      { label: 'KIT', value: 'Sony ILCE-6700 · Sigma 18-50mm f/2.8' },
      { label: 'SERIES', value: 'Human Stories, Transport & Post-Rain Light' },
      { label: 'ACTION', value: 'Click camera or scroll to #lens to inspect' },
    ],
  },
};

const DESK_LEGEND: {
  id: DeskObjectId;
  num: string;
  title: string;
  sub: string;
  color: string;
}[] = [
  { id: 'smartphone', num: '01 PHONE', title: 'KMP Mobile Apps', sub: 'Dua & Sakinah', color: '#34d399' },
  { id: 'laptop', num: '02 LAPTOP', title: 'Enterprise & Client Web', sub: 'CDBL · AR Fashion · Task', color: '#38bdf8' },
  { id: 'pc', num: '03 PC TOWER', title: 'Fine-Tuned LLMs', sub: '4× Qwen-7B & Triage', color: '#a78bfa' },
  { id: 'camera', num: '04 CAMERA', title: 'Sony a6700 Photos', sub: 'Different Angle Frames', color: '#fb923c' },
];

function paintWallBoardCanvas(
  canvas: HTMLCanvasElement,
  activeContext: DeskObjectId | null
): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const spec = WALL_FOCUS_DATA[activeContext ?? 'default'];

  // Matte dark architectural wall plaque
  ctx.fillStyle = '#0d1210';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle ambient wash matching active prop
  const glow = ctx.createRadialGradient(220, 120, 20, 220, 120, 520);
  glow.addColorStop(0, `${spec.accent}1f`);
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Soft outer hairline border
  ctx.strokeStyle = 'rgba(226, 220, 206, 0.14)';
  ctx.lineWidth = 3;
  ctx.strokeRect(10, 10, canvas.width - 20, canvas.height - 20);

  // Top accent bars
  ctx.fillStyle = spec.accent;
  ctx.fillRect(48, 46, 92, 5);
  ctx.fillStyle = '#f59e0b';
  ctx.fillRect(150, 46, 34, 5);

  // Left half: Dynamic availability OR hovered/focused desk proof
  ctx.fillStyle = spec.accent;
  ctx.font = '600 18px monospace';
  ctx.fillText(spec.eyebrow, 48, 86);

  ctx.fillStyle = '#f3f1eb';
  ctx.font = 'bold 34px sans-serif';
  ctx.fillText(spec.headline, 48, 138);

  spec.rows.forEach((row, idx) => {
    const ry = 178 + idx * 78;
    ctx.fillStyle = '#121815';
    ctx.fillRect(48, ry, 622, 64);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(48, ry, 622, 64);

    ctx.fillStyle = spec.accent;
    ctx.fillRect(48, ry, 4, 64);

    ctx.fillStyle = '#adb4ad';
    ctx.font = '600 13px monospace';
    ctx.fillText(row.label, 68, ry + 24);

    ctx.fillStyle = '#f3f1eb';
    ctx.font = '600 18px sans-serif';
    ctx.fillText(row.value, 68, ry + 50);
  });

  // Vertical divider
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(706, 46);
  ctx.lineTo(706, 414);
  ctx.stroke();

  // Right half: 2x2 Interactive Desk Legend
  ctx.fillStyle = '#f59e0b';
  ctx.font = '600 18px monospace';
  ctx.fillText('INTERACTIVE DESK MAP · HOVER OR CLICK', 742, 86);

  DESK_LEGEND.forEach((item, idx) => {
    const col = idx % 2;
    const row = Math.floor(idx / 2);
    const sx = 742 + col * 308;
    const sy = 122 + row * 144;
    const isSelected = activeContext === item.id;

    ctx.fillStyle = isSelected ? '#17221d' : '#121714';
    ctx.fillRect(sx, sy, 290, 124);
    ctx.strokeStyle = isSelected ? item.color : 'rgba(255,255,255,0.09)';
    ctx.lineWidth = isSelected ? 2.5 : 1.5;
    ctx.strokeRect(sx, sy, 290, 124);

    ctx.fillStyle = item.color;
    ctx.fillRect(sx, sy, 6, 124);

    ctx.fillStyle = item.color;
    ctx.font = '600 14px monospace';
    ctx.fillText(item.num, sx + 20, sy + 32);

    ctx.fillStyle = '#f3f1eb';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText(item.title, sx + 20, sy + 68);

    ctx.fillStyle = '#adb4ad';
    ctx.font = '15px monospace';
    ctx.fillText(item.sub, sx + 20, sy + 100);
  });
}

function createMonitorTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 540;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#0c1016';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#111622';
    ctx.fillRect(0, 0, 215, canvas.height);
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.16)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(215, 0);
    ctx.lineTo(215, canvas.height);
    ctx.stroke();

    ctx.fillStyle = '#151b2a';
    ctx.fillRect(215, 0, canvas.width - 215, 48);
    ctx.fillStyle = '#a78bfa';
    ctx.fillRect(234, 45, 195, 3);

    ctx.font = '16px monospace';
    const tree = [
      'NeuralTriage/',
      '  extract.ts',
      '  summarize.ts',
      '  rerank.ts',
      'Dua-Companion/',
      '  commonMain.kt',
      '  LiquidGlass.swift',
    ];
    tree.forEach((line, idx) => {
      ctx.fillStyle = idx === 1 ? '#c4b5fd' : '#7b849b';
      ctx.fillText(line, 22, 82 + idx * 34);
    });

    const code = [
      { text: 'const evidence = extractEvidence(bugReport)', color: '#e2e8f0' },
      { text: 'const summary  = summarizeLocal(evidence)', color: '#a78bfa' },
      { text: 'const ranked   = rerankCandidates(summary, 5)', color: '#34d399' },
      { text: '', color: '#94a3b8' },
      { text: '// Local-first NLP triage · zero cloud lock-in', color: '#f59e0b' },
      { text: 'export default triagePipeline("Abid-5/NeuralTriage")', color: '#38bdf8' },
    ];
    ctx.font = '18px monospace';
    code.forEach((line, idx) => {
      ctx.fillStyle = line.color;
      ctx.fillText(line.text, 244, 108 + idx * 36);
    });

    ctx.fillStyle = 'rgba(20, 26, 40, 0.95)';
    ctx.fillRect(244, 340, 740, 165);
    ctx.strokeStyle = 'rgba(167, 139, 250, 0.25)';
    ctx.strokeRect(244, 340, 740, 165);

    ctx.strokeStyle = '#a78bfa';
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (let x = 0; x <= 680; x += 10) {
      const progress = x / 680;
      const y = 365 + (1 - Math.exp(-3.4 * progress)) * 112 + Math.sin(x * 0.08) * 3;
      if (x === 0) ctx.moveTo(270 + x, y);
      else ctx.lineTo(270 + x, y);
    }
    ctx.stroke();

    ctx.fillStyle = '#34d399';
    ctx.font = '15px monospace';
    ctx.fillText('NEURALTRIAGE · LOCAL NLP & CANDIDATE RERANKING', 270, 368);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createLaptopTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 768;
  canvas.height = 480;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#091217';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#0f1c24';
    ctx.fillRect(0, 0, canvas.width, 46);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(26, 17, 10, 10);
    ctx.fillStyle = '#34d399';
    ctx.fillRect(46, 17, 10, 10);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(66, 17, 10, 10);

    ctx.fillStyle = '#94a3b8';
    ctx.font = '16px monospace';
    ctx.fillText('https://abidshahriar.me/web-apps', 110, 29);

    ctx.fillStyle = '#12222c';
    ctx.fillRect(36, 78, 330, 170);
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.4)';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 78, 330, 170);

    ctx.fillStyle = '#38bdf8';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('CDBL Leave System', 58, 122);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '15px monospace';
    ctx.fillText('Next.js · Prisma · RBAC', 58, 155);
    ctx.fillStyle = '#34d399';
    ctx.fillText('Approval Chains & Audits', 58, 200);

    ctx.fillStyle = '#171d18';
    ctx.fillRect(398, 78, 330, 170);
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.4)';
    ctx.strokeRect(398, 78, 330, 170);

    ctx.fillStyle = '#f59e0b';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('Task Tree Hub', 420, 122);
    ctx.fillStyle = '#cbd5e1';
    ctx.font = '15px monospace';
    ctx.fillText('MERN · OAuth · Groq AI', 420, 155);
    ctx.fillStyle = '#fde68a';
    ctx.fillText('Kanban + Prayer Sync', 420, 200);

    ctx.fillStyle = '#0d171d';
    ctx.fillRect(36, 276, 692, 165);
    ctx.fillStyle = '#38bdf8';
    ctx.font = '18px monospace';
    ctx.fillText('const calmWeb = build({ ads: 0, speed: "edge", craft: "ihsan" })', 58, 332);
    ctx.fillStyle = '#6ee7b7';
    ctx.fillText('-> Deployed static on Cloudflare / GitHub Pages (.me)', 58, 376);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function createPhoneTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 360;
  canvas.height = 720;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#08110d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#030705';
    ctx.fillRect(110, 22, 140, 24);

    ctx.fillStyle = '#0f241b';
    ctx.fillRect(26, 78, 308, 168);
    ctx.strokeStyle = 'rgba(52, 211, 153, 0.55)';
    ctx.lineWidth = 3;
    ctx.strokeRect(26, 78, 308, 168);

    ctx.fillStyle = '#6ee7b7';
    ctx.font = 'bold 18px monospace';
    ctx.fillText('DUA-COMPANION · KMP', 48, 120);
    ctx.fillStyle = '#f3f1eb';
    ctx.font = 'bold 28px sans-serif';
    ctx.fillText('Android + iOS', 48, 166);
    ctx.fillStyle = '#34d399';
    ctx.font = '16px monospace';
    ctx.fillText('M3 Expressive · Glass', 48, 212);

    const cards = [
      { title: 'commonMain/', sub: 'Shared KMP Context Core', color: '#34d399' },
      { title: 'androidMain/', sub: 'Material 3 Expressive', color: '#38bdf8' },
      { title: 'iosMain/', sub: 'SwiftUI Liquid Glass', color: '#f59e0b' },
    ];
    cards.forEach((c, idx) => {
      const y = 278 + idx * 124;
      ctx.fillStyle = '#111a16';
      ctx.fillRect(26, y, 308, 102);
      ctx.fillStyle = c.color;
      ctx.fillRect(26, y, 6, 102);
      ctx.fillStyle = '#f3f1eb';
      ctx.font = 'bold 20px monospace';
      ctx.fillText(c.title, 48, y + 42);
      ctx.fillStyle = '#9ca39b';
      ctx.font = '15px sans-serif';
      ctx.fillText(c.sub, 48, y + 74);
    });
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

interface InteractiveDeskPropProps {
  restPosition: [number, number, number];
  restRotation: [number, number, number];
  glowColor: string;
  isFocused: boolean;
  isHovered: boolean;
  onSelect: () => void;
  onHoverChange: (hovered: boolean) => void;
  screenMatRef?: React.RefObject<THREE.MeshStandardMaterial>;
  children: React.ReactNode;
}

const InteractiveDeskProp: React.FC<InteractiveDeskPropProps> = ({
  restPosition,
  restRotation,
  glowColor,
  isFocused,
  isHovered,
  onSelect,
  onHoverChange,
  screenMatRef,
  children,
}) => {
  const groupRef = useRef<THREE.Group>(null);
  const auraLightRef = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    const targetY =
      restPosition[1] + (isFocused ? 0.055 : isHovered ? 0.032 : 0);
    group.position.y = THREE.MathUtils.damp(
      group.position.y,
      targetY,
      6,
      delta
    );

    if (auraLightRef.current) {
      const targetLight = isFocused ? 1.8 : isHovered ? 0.75 : 0.14;
      auraLightRef.current.intensity = THREE.MathUtils.damp(
        auraLightRef.current.intensity,
        targetLight,
        6,
        delta
      );
    }

    if (screenMatRef?.current) {
      const targetEmissive = isFocused ? 1.55 : isHovered ? 0.98 : 0.58;
      screenMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        screenMatRef.current.emissiveIntensity,
        targetEmissive,
        6,
        delta
      );
    }
  });

  const handleOver = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHoverChange(true);
  };

  const handleOut = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    onHoverChange(false);
  };

  const handleClick = (e: ThreeEvent<MouseEvent>) => {
    e.stopPropagation();
    onSelect();
  };

  return (
    <group
      ref={groupRef}
      position={restPosition}
      rotation={restRotation}
      onPointerOver={handleOver}
      onPointerOut={handleOut}
      onClick={handleClick}
    >
      {children}
      <pointLight
        ref={auraLightRef}
        position={[0, 0.14, 0.24]}
        color={glowColor}
        intensity={0.14}
        distance={2.0}
        decay={2}
      />
    </group>
  );
};

export const DeskEnvironment: React.FC = () => {
  const {
    focusedDeskObject,
    hoveredDeskObject,
    setHoveredDeskObject,
    triggerDeskObject,
  } = useScene();

  const activeDeskContext = hoveredDeskObject ?? focusedDeskObject;

  const { wallBoardCanvas, wallBoardTexture } = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 1400;
    canvas.height = 460;
    paintWallBoardCanvas(canvas, null);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    return { wallBoardCanvas: canvas, wallBoardTexture: tex };
  }, []);

  useEffect(() => {
    paintWallBoardCanvas(wallBoardCanvas, activeDeskContext);
    wallBoardTexture.needsUpdate = true;
  }, [activeDeskContext, wallBoardCanvas, wallBoardTexture]);
  const horizonPrintTexture = useMemo(
    () => createGalleryPrintTexture('horizon'),
    []
  );
  const monsoonPrintTexture = useMemo(
    () => createGalleryPrintTexture('monsoon'),
    []
  );
  const monitorTexture = useMemo(() => createMonitorTexture(), []);
  const laptopTexture = useMemo(() => createLaptopTexture(), []);
  const phoneTexture = useMemo(() => createPhoneTexture(), []);

  const allSlats = useMemo(
    () => [
      ...Array.from({ length: 14 }, (_, i) => 2.25 + i * 0.092),
      ...Array.from({ length: 12 }, (_, i) => 6.95 + i * 0.091),
    ],
    []
  );
  const slatsMeshRef = useRef<THREE.InstancedMesh>(null);

  useEffect(() => {
    const mesh = slatsMeshRef.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    allSlats.forEach((x, idx) => {
      dummy.position.set(x, 0.45, -1.11);
      dummy.updateMatrix();
      mesh.setMatrixAt(idx, dummy.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [allSlats]);

  const monitorScreenMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const laptopScreenMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const phoneScreenMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const dockRingMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const pcAccentLightRef = useRef<THREE.PointLight>(null);

  useFrame((_, delta) => {
    if (dockRingMatRef.current) {
      const target =
        focusedDeskObject === 'smartphone'
          ? 1.5
          : hoveredDeskObject === 'smartphone'
          ? 1.0
          : 0.25;
      dockRingMatRef.current.emissiveIntensity = THREE.MathUtils.damp(
        dockRingMatRef.current.emissiveIntensity,
        target,
        5,
        delta
      );
    }

    if (pcAccentLightRef.current) {
      const targetPc =
        focusedDeskObject === 'pc'
          ? 2.1
          : hoveredDeskObject === 'pc'
          ? 1.5
          : 0.95;
      pcAccentLightRef.current.intensity = THREE.MathUtils.damp(
        pcAccentLightRef.current.intensity,
        targetPc,
        5,
        delta
      );
    }
  });

  const handleSelectDevice = (id: DeskObjectId) => {
    triggerDeskObject(id);
  };

  return (
    <group>
      {/* Continuous darkroom studio floor */}
      <mesh
        rotation={[-Math.PI / 2, 0, 0]}
        position={[4.0, -1.74, 0]}
        receiveShadow
      >
        <planeGeometry args={[34, 18]} />
        <meshStandardMaterial color="#090c0b" roughness={0.95} metalness={0.05} />
      </mesh>

      {/* Unbroken architectural back wall across entire studio */}
      <mesh position={[4.0, 0.75, -1.16]} receiveShadow>
        <boxGeometry args={[24, 5.4, 0.08]} />
        <meshStandardMaterial color="#0e1210" roughness={0.9} metalness={0.1} />
      </mesh>

      {/* Continuous architectural baseboard & upper picture-rail trim */}
      <mesh position={[4.0, -1.66, -1.11]} receiveShadow>
        <boxGeometry args={[24, 0.16, 0.04]} />
        <meshStandardMaterial color="#141917" roughness={0.85} metalness={0.15} />
      </mesh>
      <mesh position={[4.0, 2.05, -1.11]}>
        <boxGeometry args={[24, 0.025, 0.03]} />
        <meshStandardMaterial color="#19201d" roughness={0.7} metalness={0.25} />
      </mesh>

      {/* Warm walnut acoustic slat panels bridging desk -> right studio (instanced) */}
      <instancedMesh
        ref={slatsMeshRef}
        args={[undefined, undefined, allSlats.length]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.045, 3.8, 0.035]} />
        <meshStandardMaterial color="#2b1e15" roughness={0.84} metalness={0.05} />
      </instancedMesh>

      {/* Continuous horizon walnut wall ledge extending desk line rightwards */}
      <group>
        <mesh position={[5.05, -0.02, -0.84]} castShadow receiveShadow>
          <boxGeometry args={[5.2, 0.045, 0.52]} />
          <meshStandardMaterial color="#312219" roughness={0.78} metalness={0.06} />
        </mesh>

        {/* Grounded hardcover design/photography book stack */}
        <group position={[3.35, 0.002, -0.82]}>
          <mesh position={[0, 0.02, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.34, 0.04, 0.24]} />
            <meshStandardMaterial color="#1a211e" roughness={0.85} />
          </mesh>
          <mesh position={[0.01, 0.058, 0.01]} rotation={[0, 0.06, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.31, 0.035, 0.22]} />
            <meshStandardMaterial color="#252c28" roughness={0.82} />
          </mesh>
          <mesh position={[-0.01, 0.09, -0.01]} rotation={[0, -0.05, 0]} castShadow receiveShadow>
            <boxGeometry args={[0.28, 0.028, 0.2]} />
            <meshStandardMaterial color="#3c2b1e" roughness={0.8} />
          </mesh>
        </group>

        {/* Minimalist matte ceramic vessel with brass rim accent */}
        <group position={[6.65, 0.002, -0.82]}>
          <mesh position={[0, 0.13, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[0.07, 0.095, 0.26, 24]} />
            <meshStandardMaterial color="#1d2220" roughness={0.78} metalness={0.1} />
          </mesh>
          <mesh position={[0, 0.262, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.07, 0.006, 10, 28]} />
            <meshStandardMaterial color="#c99b52" roughness={0.4} metalness={0.75} />
          </mesh>
        </group>
      </group>

      {/* Framed minimalist darkroom photography prints on right gallery wall */}
      {[
        { x: 4.45, tex: horizonPrintTexture },
        { x: 5.85, tex: monsoonPrintTexture },
      ].map(({ x, tex }, idx) => (
        <group key={`print-${idx}`}>
          <group position={[x, 0.96, -1.1]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.02, 0.78, 0.035]} />
              <meshStandardMaterial color="#161918" roughness={0.55} metalness={0.4} />
            </mesh>
            <mesh position={[0, 0, 0.019]}>
              <planeGeometry args={[0.96, 0.72]} />
              <meshStandardMaterial
                map={tex}
                emissiveMap={tex}
                emissive="#ffffff"
                emissiveIntensity={0.38}
                roughness={0.88}
              />
            </mesh>
          </group>
          {/* Architectural picture-light bar above each frame */}
          <group position={[x, 1.43, -1.03]}>
            <mesh castShadow>
              <boxGeometry args={[0.42, 0.022, 0.09]} />
              <meshStandardMaterial color="#1b1f1d" roughness={0.45} metalness={0.7} />
            </mesh>
            <mesh position={[0, -0.012, 0.02]}>
              <boxGeometry args={[0.36, 0.006, 0.018]} />
              <meshStandardMaterial
                color="#fde68a"
                emissive="#f59e0b"
                emissiveIntensity={0.9}
              />
            </mesh>
          </group>
        </group>
      ))}

      {/* ================= STUDIO BIO & TECH STACK WALL BOARD ================= */}
      <group position={[0.16, 1.06, -1.1]}>
        {/* Matte anodized frame */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.38, 0.78, 0.03]} />
          <meshStandardMaterial color="#171d1a" roughness={0.5} metalness={0.6} />
        </mesh>
        {/* Crisp backlit plaque showing stacks, bio & impressions */}
        <mesh position={[0, 0, 0.017]}>
          <planeGeometry args={[2.3, 0.72]} />
          <meshStandardMaterial
            map={wallBoardTexture}
            emissiveMap={wallBoardTexture}
            emissive="#ffffff"
            emissiveIntensity={0.52}
            roughness={0.88}
          />
        </mesh>
      </group>

      {/* ================= L-SHAPED ADJUSTABLE DESK ================= */}
      <NormalizedGLB
        url="./models/desk.glb"
        targetSize={3.7}
        anchorY="top"
        position={[0.12, 0, 0.1]}
        rotation={[0, -Math.PI / 2, 0]}
        fallbackSize={[3.6, 0.06, 1.5]}
      />

      {/* Charcoal wool desk mat centered cleanly under monitor, keyboard, mouse & phone */}
      <mesh position={[0.08, 0.004, 0.1]} receiveShadow>
        <boxGeometry args={[1.68, 0.008, 0.62]} />
        <meshStandardMaterial color="#181c1a" roughness={0.94} metalness={0.04} />
      </mesh>

      {/* ================= ORGANIZED DESK PROPS ================= */}
      {/* Articulated Architect Desk Lamp (back-left, casting warm pool over laptop & camera) */}
      <NormalizedGLB
        url="./models/lamp.glb"
        targetSize={0.68}
        position={[-1.34, 0, -0.44]}
        rotation={[0, Math.PI * 0.36, 0]}
        fallbackSize={[0.2, 0.6, 0.2]}
      />

      {/* House Plant in terracotta pot (cleanly visible on open back-right desktop space) */}
      <NormalizedGLB
        url="./models/plant.glb"
        targetSize={0.56}
        position={[0.96, 0, -0.58]}
        rotation={[0, -0.35, 0]}
        fallbackSize={[0.26, 0.5, 0.26]}
      />

      {/* MacBook Pro on aluminum riser (left-center, clickable -> Web Apps) */}
      <InteractiveDeskProp
        restPosition={[-0.92, 0.055, -0.16]}
        restRotation={[0, 0.34, 0]}
        glowColor="#38bdf8"
        isFocused={focusedDeskObject === 'laptop'}
        isHovered={hoveredDeskObject === 'laptop'}
        onSelect={() => handleSelectDevice('laptop')}
        onHoverChange={(h) => setHoveredDeskObject(h ? 'laptop' : null)}
        screenMatRef={laptopScreenMatRef}
      >
        <NormalizedGLB
          url="./models/macbook.glb"
          targetSize={0.62}
          position={[0, 0, 0]}
          fallbackSize={[0.42, 0.25, 0.3]}
        />
        <mesh position={[0.004, 0.222, -0.198]}>
          <planeGeometry args={[0.53, 0.35]} />
          <meshStandardMaterial
            ref={laptopScreenMatRef}
            map={laptopTexture}
            emissiveMap={laptopTexture}
            emissive="#ffffff"
            emissiveIntensity={0.58}
            roughness={0.9}
          />
        </mesh>
      </InteractiveDeskProp>

      <mesh
        position={[-0.92, 0.028, -0.16]}
        rotation={[0, 0.34, 0]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.42, 0.055, 0.3]} />
        <meshStandardMaterial color="#2a2f2d" roughness={0.35} metalness={0.8} />
      </mesh>

      {/* Camera dp6b5ILj6At (front-left of desk mat, clickable -> Photography) */}
      <InteractiveDeskProp
        restPosition={[-0.56, 0.008, 0.28]}
        restRotation={[0, 0.52, 0]}
        glowColor="#fb923c"
        isFocused={focusedDeskObject === 'camera'}
        isHovered={hoveredDeskObject === 'camera'}
        onSelect={() => handleSelectDevice('camera')}
        onHoverChange={(h) => setHoveredDeskObject(h ? 'camera' : null)}
      >
        <NormalizedGLB
          url="./models/camera.glb"
          targetSize={0.28}
          fallbackSize={[0.18, 0.12, 0.14]}
        />
      </InteractiveDeskProp>

      {/* Wireless Charging Dock + Smartphone (cleanly placed right of mouse/keyboard, clickable -> KMP Mobile) */}
      <group position={[0.78, 0.008, 0.18]}>
        <mesh position={[0, 0.006, 0]} receiveShadow castShadow>
          <cylinderGeometry args={[0.095, 0.105, 0.012, 28]} />
          <meshStandardMaterial color="#181c1a" roughness={0.4} metalness={0.65} />
        </mesh>
        <mesh position={[0, 0.013, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[0.068, 0.078, 32]} />
          <meshStandardMaterial
            ref={dockRingMatRef}
            color="#34d399"
            emissive="#34d399"
            emissiveIntensity={0.25}
          />
        </mesh>
      </group>

      <InteractiveDeskProp
        restPosition={[0.78, 0.03, 0.18]}
        restRotation={[-0.78, -0.26, 0]}
        glowColor="#34d399"
        isFocused={focusedDeskObject === 'smartphone'}
        isHovered={hoveredDeskObject === 'smartphone'}
        onSelect={() => handleSelectDevice('smartphone')}
        onHoverChange={(h) => setHoveredDeskObject(h ? 'smartphone' : null)}
        screenMatRef={phoneScreenMatRef}
      >
        <NormalizedGLB
          url="./models/phone.glb"
          targetSize={0.28}
          rotation={[0, Math.PI, 0]}
          fallbackSize={[0.14, 0.28, 0.03]}
        />
        <mesh position={[0, 0.138, 0.0185]}>
          <planeGeometry args={[0.122, 0.246]} />
          <meshStandardMaterial
            ref={phoneScreenMatRef}
            map={phoneTexture}
            emissiveMap={phoneTexture}
            emissive="#ffffff"
            emissiveIntensity={0.6}
            roughness={0.9}
          />
        </mesh>
        <mesh position={[0, 0.14, 0]} visible={false}>
          <boxGeometry args={[0.2, 0.32, 0.08]} />
          <meshBasicMaterial />
        </mesh>
      </InteractiveDeskProp>

      {/* Desktop Monitor (center-back, clickable -> Trained ML Models) */}
      <InteractiveDeskProp
        restPosition={[0.14, 0, -0.34]}
        restRotation={[0, 0, 0]}
        glowColor="#a78bfa"
        isFocused={focusedDeskObject === 'pc'}
        isHovered={hoveredDeskObject === 'pc'}
        onSelect={() => handleSelectDevice('pc')}
        onHoverChange={(h) => setHoveredDeskObject(h ? 'pc' : null)}
        screenMatRef={monitorScreenMatRef}
      >
        <NormalizedGLB
          url="./models/monitor.glb"
          targetSize={1.08}
          fallbackSize={[1.0, 0.65, 0.2]}
        />
        <mesh position={[0, 0.495, 0.014]}>
          <planeGeometry args={[0.98, 0.515]} />
          <meshStandardMaterial
            ref={monitorScreenMatRef}
            map={monitorTexture}
            emissiveMap={monitorTexture}
            emissive="#ffffff"
            emissiveIntensity={0.6}
            roughness={0.9}
          />
        </mesh>
      </InteractiveDeskProp>

      {/* Modern PC Tower on Right L-Wing: rotated so tempered glass (-Z) & front fans (-X) face front-left! */}
      <group
        position={[1.44, 0, 0.2]}
        rotation={[0, Math.PI - 0.5, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHoveredDeskObject('pc');
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          setHoveredDeskObject(null);
        }}
        onClick={(e) => {
          e.stopPropagation();
          handleSelectDevice('pc');
        }}
      >
        <NormalizedGLB
          url="./models/pc.glb"
          targetSize={0.62}
          fallbackSize={[0.28, 0.56, 0.52]}
        />
        {/* Soft internal glass illumination showing GPU, motherboard & cooler */}
        <pointLight
          ref={pcAccentLightRef}
          position={[0.02, 0.3, -0.26]}
          color="#a78bfa"
          intensity={0.95}
          distance={1.1}
          decay={2}
        />
      </group>

      {/* Keyboard centered cleanly under monitor */}
      <NormalizedGLB
        url="./models/keyboard.glb"
        targetSize={0.5}
        position={[0.06, 0.008, 0.12]}
        rotation={[0, 0, 0]}
        fallbackSize={[0.48, 0.02, 0.16]}
      />

      {/* Mouse neatly to the right of keyboard (facing forward toward monitor) */}
      <NormalizedGLB
        url="./models/mouse.glb"
        targetSize={0.135}
        position={[0.48, 0.008, 0.12]}
        rotation={[0, Math.PI - 0.08, 0]}
        fallbackSize={[0.08, 0.05, 0.12]}
      />

      {/* Coffee Mug on cork coaster front-right of mouse/dock */}
      <group position={[0.96, 0, 0.44]}>
        <mesh position={[0, 0.004, 0]} receiveShadow>
          <cylinderGeometry args={[0.066, 0.066, 0.008, 24]} />
          <meshStandardMaterial color="#7c5a3c" roughness={0.9} />
        </mesh>
        <NormalizedGLB
          url="./models/mug.glb"
          targetSize={0.13}
          position={[0, 0.008, 0]}
          rotation={[0, 0.65, 0]}
          fallbackSize={[0.09, 0.11, 0.09]}
        />
      </group>
    </group>
  );
};
