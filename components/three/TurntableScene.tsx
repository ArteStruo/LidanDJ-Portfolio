"use client";

import { ContactShadows, Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame, type ThreeEvent } from "@react-three/fiber";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";

import { PauseIcon, PlayIcon } from "@/components/site/icons";

const BRAND = "#e3173e";
const RPM_33 = (33.33 / 60) * Math.PI * 2; // ≈ 3.49 rad/s
const TOP = 0.116; // height of the plinth's top plate
const RECORD_X = -0.3;

/* ------------------------------------------------------------------ */
/* Textures, drawn once into canvases: no image downloads.             */
/* ------------------------------------------------------------------ */

function canvasTexture(canvas: HTMLCanvasElement) {
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function makeGrooveTexture() {
  const size = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const c = size / 2;

  ctx.fillStyle = "#0d0c0c";
  ctx.fillRect(0, 0, size, size);

  const gaps = [0.5, 0.63, 0.76, 0.88].map((f) => c * f);
  for (let r = c * 0.36; r < c * 0.985; r += 1.6) {
    const nearGap = gaps.some((g) => Math.abs(r - g) < 3);
    const shade = nearGap ? 4 : 30 + Math.round(Math.random() * 40);
    ctx.strokeStyle = `rgb(${shade},${shade},${shade})`;
    ctx.lineWidth = nearGap ? 2.6 : 0.9;
    ctx.beginPath();
    ctx.arc(c, c, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  return canvasTexture(canvas);
}

function makeLabelTexture(font: string) {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  const c = size / 2;

  ctx.fillStyle = BRAND;
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = "rgba(255,255,255,0.4)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(c, c, c * 0.9, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = "#fff";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `800 104px ${font}`;
  ctx.fillText("LIDAN", c, c - 82);
  ctx.font = `600 26px ${font}`;
  ctx.fillStyle = "rgba(255,255,255,0.85)";
  ctx.fillText("PROGRESSIVE HOUSE", c, c + 86);
  ctx.fillText("33⅓ RPM · SIDE A", c, c + 122);
  return canvasTexture(canvas);
}

/** Strobe dots around the platter edge, like the real thing. */
function makeStrobeTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 2048;
  canvas.height = 64;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#8d8883";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "#3a3735";
  for (let i = 0; i < 180; i++) {
    const x = (i / 180) * canvas.width;
    ctx.fillRect(x, 10, 5, 14);
    ctx.fillRect(x + 5, 40, 5, 14);
  }
  return canvasTexture(canvas);
}

function makeBadgeTexture(font: string) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "rgba(244,239,234,0.85)";
  ctx.textBaseline = "middle";
  ctx.font = `800 64px ${font}`;
  ctx.fillText("LIDAN", 8, 64);
  ctx.fillStyle = BRAND;
  ctx.fillRect(220, 56, 22, 16);
  return canvasTexture(canvas);
}

/* ------------------------------------------------------------------ */
/* The deck                                                            */
/* ------------------------------------------------------------------ */

type DeckProps = {
  playing: boolean;
  onToggle: () => void;
  font: string;
  reduced: boolean;
};

const dark = { color: "#2a2727", roughness: 0.5, metalness: 0.2 } as const;
const silver = { color: "#b9b4ae", roughness: 0.28, metalness: 0.95 } as const;

function Deck({ playing, onToggle, font, reduced }: DeckProps) {
  const deck = useRef<THREE.Group>(null);
  const record = useRef<THREE.Group>(null);
  const platter = useRef<THREE.Mesh>(null);
  const arm = useRef<THREE.Group>(null);
  const armTilt = useRef<THREE.Group>(null);
  const led = useRef<THREE.MeshStandardMaterial>(null);

  const speed = useRef(playing ? RPM_33 : 0);
  const playTime = useRef(0);
  const pointer = useRef({ x: 0, y: 0 });
  const scratch = useRef({ active: false, lastX: 0, side: 1, delta: 0 });

  const textures = useMemo(
    () => ({
      grooves: makeGrooveTexture(),
      label: makeLabelTexture(font),
      strobe: makeStrobeTexture(),
      badge: makeBadgeTexture(font),
    }),
    [font],
  );
  useEffect(() => () => Object.values(textures).forEach((t) => t.dispose()), [textures]);

  useEffect(() => {
    const onMove = (e: PointerEvent) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      document.body.style.cursor = "";
    };
  }, []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 1 / 30);
    const s = scratch.current;

    // Motor: spins up quickly, coasts down slowly. A hand on the record wins.
    const motor = playing ? RPM_33 : 0;
    const rate = playing ? 3 : 1.1;
    if (s.active) {
      speed.current = 0;
    } else {
      speed.current += (motor - speed.current) * Math.min(1, dt * rate);
    }
    const turn = speed.current * dt;
    if (record.current) record.current.rotation.y -= turn - s.delta;
    if (platter.current) platter.current.rotation.y -= turn;
    s.delta = 0;

    // Tonearm swings in while playing and creeps inward like a track playing out.
    if (playing) playTime.current += dt;
    const armTarget = playing ? -0.5 - Math.min(playTime.current / 240, 1) * 0.12 : 0;
    if (arm.current && armTilt.current) {
      const a = arm.current.rotation;
      a.y += (armTarget - a.y) * Math.min(1, dt * 2.4);
      const moving = Math.abs(armTarget - a.y) > 0.03;
      const tiltTarget = moving ? -0.02 : playing ? 0.05 : 0.03;
      armTilt.current.rotation.x += (tiltTarget - armTilt.current.rotation.x) * Math.min(1, dt * 6);
    }

    if (led.current) {
      const glow = playing ? 2.4 + Math.sin(state.clock.elapsedTime * 3) * 0.3 : 0.15;
      led.current.emissiveIntensity += (glow - led.current.emissiveIntensity) * Math.min(1, dt * 8);
    }

    // Lean toward the pointer, a little.
    if (deck.current && !reduced) {
      const r = deck.current.rotation;
      r.x += (pointer.current.y * 0.07 - r.x) * Math.min(1, dt * 2.5);
      r.y += (-0.32 + pointer.current.x * 0.14 - r.y) * Math.min(1, dt * 2.5);
    }
  });

  /* Scratching: horizontal drag turns the record; direction depends on
     whether you grabbed its near or far half. */
  function onRecordDown(e: ThreeEvent<PointerEvent>) {
    e.stopPropagation();
    (e.target as Element).setPointerCapture(e.pointerId);
    // Where on the record, in the deck's own frame (the record sits at z = 0).
    const onDeck = deck.current!.worldToLocal(e.point.clone());
    scratch.current = { active: true, lastX: e.clientX, side: onDeck.z >= 0 ? 1 : -1, delta: 0 };
    document.body.style.cursor = "grabbing";
  }
  function onRecordMove(e: ThreeEvent<PointerEvent>) {
    const s = scratch.current;
    if (!s.active) return;
    s.delta += (e.clientX - s.lastX) * 0.012 * s.side;
    s.lastX = e.clientX;
  }
  function onRecordUp(e: ThreeEvent<PointerEvent>) {
    (e.target as Element).releasePointerCapture?.(e.pointerId);
    scratch.current.active = false;
    document.body.style.cursor = "grab";
  }

  return (
    <group ref={deck} rotation={[0, -0.32, 0]}>
      {/* Plinth */}
      <RoundedBox args={[2.5, 0.22, 1.9]} radius={0.05} smoothness={4}>
        <meshStandardMaterial {...dark} />
      </RoundedBox>
      <mesh position={[0, TOP - 0.004, 0]}>
        <boxGeometry args={[2.42, 0.01, 1.82]} />
        <meshStandardMaterial color="#6d6864" roughness={0.38} metalness={0.75} />
      </mesh>
      <mesh position={[-0.88, TOP + 0.002, -0.8]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[0.44, 0.11]} />
        <meshBasicMaterial map={textures.badge} transparent toneMapped={false} />
      </mesh>

      {/* Platter with strobe dots */}
      <mesh ref={platter} position={[RECORD_X, TOP + 0.035, 0]}>
        <cylinderGeometry args={[0.84, 0.84, 0.07, 128, 1]} />
        <meshStandardMaterial attach="material-0" map={textures.strobe} roughness={0.3} metalness={0.9} />
        <meshStandardMaterial attach="material-1" color="#111" roughness={0.9} />
        <meshStandardMaterial attach="material-2" color="#111" roughness={0.9} />
      </mesh>

      {/* Record: the part you can grab */}
      <group
        ref={record}
        position={[RECORD_X, TOP + 0.078, 0]}
        onPointerDown={onRecordDown}
        onPointerMove={onRecordMove}
        onPointerUp={onRecordUp}
        onPointerOver={(e) => {
          e.stopPropagation();
          if (!scratch.current.active) document.body.style.cursor = "grab";
        }}
        onPointerOut={() => {
          if (!scratch.current.active) document.body.style.cursor = "";
        }}
      >
        <mesh>
          <cylinderGeometry args={[0.79, 0.79, 0.016, 128, 1]} />
          <meshStandardMaterial attach="material-0" color="#121111" roughness={0.3} />
          <meshPhysicalMaterial
            attach="material-1"
            map={textures.grooves}
            bumpMap={textures.grooves}
            bumpScale={1.2}
            roughness={0.3}
            metalness={0.4}
            clearcoat={1}
            clearcoatRoughness={0.1}
          />
          <meshStandardMaterial attach="material-2" color="#0a0a0a" />
        </mesh>
        <mesh position={[0, 0.0085, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[0.27, 64]} />
          <meshStandardMaterial map={textures.label} roughness={0.7} />
        </mesh>
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.016, 0.016, 0.05, 16]} />
          <meshStandardMaterial {...silver} />
        </mesh>
      </group>

      {/* Tonearm: base, pivot, then a group that swings and tilts */}
      <group position={[0.88, TOP, -0.62]}>
        <mesh position={[0, 0.03, 0]}>
          <cylinderGeometry args={[0.13, 0.14, 0.06, 48]} />
          <meshStandardMaterial {...silver} />
        </mesh>
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.035, 0.04, 0.1, 24]} />
          <meshStandardMaterial {...silver} />
        </mesh>
        <group ref={arm} position={[0, 0.16, 0]}>
          <group ref={armTilt} rotation={[0.03, 0, 0]}>
            <mesh position={[0, 0, 0.53]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.014, 0.014, 1.06, 16]} />
              <meshStandardMaterial {...silver} />
            </mesh>
            {/* Headshell with a red cartridge */}
            <group position={[0, -0.012, 1.1]} rotation={[0, 0.35, 0]}>
              <mesh>
                <boxGeometry args={[0.08, 0.018, 0.17]} />
                <meshStandardMaterial color="#141313" roughness={0.4} metalness={0.4} />
              </mesh>
              <mesh position={[0, -0.03, 0.02]}>
                <boxGeometry args={[0.055, 0.045, 0.08]} />
                <meshStandardMaterial color={BRAND} roughness={0.35} />
              </mesh>
              <mesh position={[0.05, 0.005, 0.07]}>
                <boxGeometry args={[0.06, 0.006, 0.014]} />
                <meshStandardMaterial {...silver} />
              </mesh>
            </group>
            {/* Counterweight */}
            <mesh position={[0, 0, -0.2]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.065, 0.065, 0.14, 32]} />
              <meshStandardMaterial color="#2b2828" roughness={0.3} metalness={0.8} />
            </mesh>
          </group>
        </group>
      </group>

      {/* Arm rest */}
      <mesh position={[0.88, TOP + 0.06, 0.38]}>
        <cylinderGeometry args={[0.02, 0.025, 0.12, 16]} />
        <meshStandardMaterial {...dark} />
      </mesh>

      {/* Pitch fader */}
      <mesh position={[1.08, TOP + 0.002, 0.42]}>
        <boxGeometry args={[0.05, 0.004, 0.62]} />
        <meshStandardMaterial color="#0b0a0a" roughness={0.9} />
      </mesh>
      <mesh position={[1.08, TOP + 0.022, 0.5]}>
        <boxGeometry args={[0.1, 0.035, 0.05]} />
        <meshStandardMaterial color="#2f2c2c" roughness={0.5} metalness={0.4} />
      </mesh>

      {/* Start / stop button and its LED */}
      <group
        position={[-1.02, TOP, 0.74]}
        onClick={(e) => {
          e.stopPropagation();
          onToggle();
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => (document.body.style.cursor = "")}
      >
        <RoundedBox args={[0.3, 0.04, 0.2]} radius={0.015} position={[0, 0.015, 0]}>
          <meshStandardMaterial color="#3a3636" roughness={0.45} metalness={0.5} />
        </RoundedBox>
        <mesh position={[0.24, 0.01, -0.03]}>
          <sphereGeometry args={[0.022, 16, 16]} />
          <meshStandardMaterial ref={led} color={BRAND} emissive={BRAND} emissiveIntensity={0.15} toneMapped={false} />
        </mesh>
      </group>
      {[-0.62, -0.46].map((x) => (
        <mesh key={x} position={[x, TOP + 0.01, 0.8]}>
          <cylinderGeometry args={[0.045, 0.045, 0.02, 24]} />
          <meshStandardMaterial color="#3a3636" roughness={0.45} metalness={0.5} />
        </mesh>
      ))}
    </group>
  );
}

function StudioLights() {
  return (
    <Environment resolution={256} frames={1}>
      <Lightformer form="rect" intensity={1.6} color="#ffffff" position={[0, 5, 2]} scale={[6, 0.6, 1]} />
      <Lightformer form="rect" intensity={2.6} color={BRAND} position={[-5, 1.5, -1]} rotation-y={Math.PI / 2} scale={[4, 1, 1]} />
      <Lightformer form="rect" intensity={1.1} color="#ffd9c7" position={[5, 2, 1]} rotation-y={-Math.PI / 2} scale={[3, 0.6, 1]} />
      <Lightformer form="ring" intensity={0.8} color="#ffffff" position={[2, 4, -4]} scale={1.5} />
    </Environment>
  );
}

/* ------------------------------------------------------------------ */

export default function TurntableScene() {
  const wrapper = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  // Loaded with ssr: false, so window is safe in the initialisers.
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [playing, setPlaying] = useState(() => !reduced);
  const [font, setFont] = useState<string | null>(null);

  useEffect(() => {
    // Draw the labels in Archivo, not a fallback face.
    const family =
      getComputedStyle(document.documentElement).getPropertyValue("--font-archivo").trim() || "sans-serif";
    let cancelled = false;
    document.fonts
      .load(`800 64px ${family}`)
      .catch(() => undefined)
      .finally(() => !cancelled && setFont(family));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const el = wrapper.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "100px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const toggle = () => setPlaying((p) => !p);

  return (
    <div ref={wrapper} className="relative size-full">
      {font ? (
        <Canvas
          dpr={[1, 1.75]}
          frameloop={visible ? "always" : "never"}
          camera={{ position: [0, 3.1, 3.8], fov: 32 }}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          role="img"
          aria-label="3D turntable playing a DJ Lidan record. Drag the record to scratch."
          style={{ touchAction: "pan-y" }}
        >
          <ambientLight intensity={0.55} />
          <directionalLight position={[2, 5, 3]} intensity={2.4} />
          <directionalLight position={[-1, 1.5, 5]} intensity={0.9} />
          <StudioLights />
          <group position={[0, -0.15, 0]}>
            <Deck playing={playing} onToggle={toggle} font={font} reduced={reduced} />
          </group>
          <ContactShadows position={[0, -0.27, 0]} opacity={0.7} scale={6} blur={2.6} far={1.2} frames={1} />
        </Canvas>
      ) : null}

      {/* The same control as the deck's start button, for keyboards and screen readers */}
      <div className="absolute inset-x-0 bottom-[6%] flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={toggle}
          aria-pressed={playing}
          className="inline-flex min-h-11 items-center gap-2.5 rounded-full border border-line-strong bg-night/70 px-4 text-sm font-medium text-ink backdrop-blur transition-colors hover:border-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand"
        >
          <span className="flex size-5 items-center justify-center rounded-full bg-brand text-white">
            {playing ? <PauseIcon className="size-2.5" /> : <PlayIcon className="size-2.5 translate-x-px" />}
          </span>
          {playing ? "Stop the deck" : "Start the deck"}
        </button>
        <p className="meta hidden md:block">Drag the record to scratch</p>
      </div>
    </div>
  );
}
