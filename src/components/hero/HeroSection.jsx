import { useMemo, useRef, useEffect, useState, Suspense } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import Button from "../ui/Button";

function FinancialSpire({ progressRef }) {
  const spireRef = useRef();
  const outerRingRef = useRef();
  const midRingRef = useRef();
  const innerRingRef = useRef();
  const nodesRef = useRef([]);
  const pointsRef = useRef();

  const smoothP = useRef(0);

  const particlePositions = useMemo(() => {
    const count = 180;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const r = 3.8 + (i % 15) * 0.45;
      const theta = i * 2.39996;
      const y = ((i % 21) - 10) * 0.52;
      arr[i * 3] = Math.cos(theta) * r;
      arr[i * 3 + 1] = y;
      arr[i * 3 + 2] = Math.sin(theta) * r - 1.2;
    }
    return arr;
  }, []);

  const lineGeometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array([0, 0, 0, 3.8, 0, 0]), 3));
    return g;
  }, []);

  useFrame((state, delta) => {
    const d = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();
    // Smooth damped scroll progress
    smoothP.current += (progressRef.current - smoothP.current) * Math.min(1, d * 8);
    const p = smoothP.current;

    // Ascending 3D Growth Spire — climbs, banks forward, and rotates as user scrolls
    if (spireRef.current) {
      spireRef.current.position.y = p * 2.85 - 0.15 + Math.sin(t * 0.9) * 0.12;
      spireRef.current.position.z = -p * 1.4;
      spireRef.current.rotation.y = t * 0.18 + p * Math.PI * 1.15;
      spireRef.current.rotation.x = 0.16 + p * 0.55;
      spireRef.current.rotation.z = -p * 0.18;
      const scale = 1 + p * 0.22;
      spireRef.current.scale.set(scale, scale, scale);
    }

    if (outerRingRef.current) {
      const rs = 1 + p * 0.48;
      outerRingRef.current.scale.set(rs, rs, rs);
      outerRingRef.current.rotation.z = -t * 0.09 - p * 0.8;
    }

    if (midRingRef.current) {
      const ms = 1 + p * 0.32;
      midRingRef.current.scale.set(ms, ms, ms);
      midRingRef.current.rotation.x = Math.PI / 3.2 + t * 0.12 + p * 0.65;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.y = t * 0.25 + p * 1.2;
    }

    // 6 Asset Pillars sweep outward and rise with scroll
    nodesRef.current.forEach((node, i) => {
      if (!node) return;
      const angle = t * 0.2 + p * 2.2 + (i * Math.PI * 2) / 6;
      const radius = 3.85 + p * 2.1;
      node.position.set(
        Math.cos(angle) * radius,
        p * 2.4 + Math.sin(t * 0.7 + i) * 0.38,
        Math.sin(angle) * radius
      );
      node.rotation.y += d * 0.4;
    });

    // Dust field drifts downward relative to the ascending spire (sensation of altitude!)
    if (pointsRef.current) {
      pointsRef.current.position.y = -p * 3.2;
      pointsRef.current.rotation.y = t * 0.03;
    }
  });

  const nodes = [
    { id: "equity", color: "#c49d3b" },
    { id: "derivatives", color: "#1e3a5f" },
    { id: "commodities", color: "#d4b259" },
    { id: "currency", color: "#64748b" },
    { id: "mutual-funds", color: "#a8842a" },
    { id: "ipo", color: "#22416d" },
  ];

  return (
    <group>
      {/* Rising Altitude Dust */}
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={180}
            itemSize={3}
            array={particlePositions}
          />
        </bufferGeometry>
        <pointsMaterial color="#a8842a" size={0.055} transparent opacity={0.42} sizeAttenuation />
      </points>

      {/* Main Ascending 3D Assembly */}
      <group ref={spireRef}>
        {/* Upper Faceted Growth Spire (Architectural Obelisk/Diamond) */}
        <mesh position={[0, 0.55, 0]}>
          <coneGeometry args={[0.92, 2.35, 6]} />
          <meshStandardMaterial color="#d4b259" metalness={0.86} roughness={0.18} envMapIntensity={1.5} />
        </mesh>
        {/* Lower Counter-Balanced Anchor */}
        <mesh position={[0, -0.95, 0]} rotation={[Math.PI, 0, 0]}>
          <coneGeometry args={[0.92, 1.35, 6]} />
          <meshStandardMaterial color="#173054" metalness={0.8} roughness={0.22} envMapIntensity={1.3} />
        </mesh>
        {/* Sleek Central Metallic Collar */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.35, 0]}>
          <torusGeometry args={[1.06, 0.08, 16, 48]} />
          <meshStandardMaterial color="#f5e6be" metalness={0.92} roughness={0.12} envMapIntensity={1.7} />
        </mesh>

        {/* Architectural Wireframe Halo */}
        <mesh ref={innerRingRef}>
          <octahedronGeometry args={[1.9, 0]} />
          <meshBasicMaterial color="#1e3a5f" wireframe transparent opacity={0.18} />
        </mesh>

        {/* Outer Brushed Gold Orbit Ring */}
        <mesh ref={outerRingRef} rotation={[Math.PI / 2.6, 0.25, 0]}>
          <torusGeometry args={[3.05, 0.06, 18, 96]} />
          <meshStandardMaterial color="#c49d3b" metalness={0.9} roughness={0.16} envMapIntensity={1.6} />
        </mesh>

        {/* Middle Precision Steel Orbit Ring */}
        <mesh ref={midRingRef} rotation={[Math.PI / 3.2, -0.45, 0]}>
          <torusGeometry args={[2.35, 0.04, 16, 80]} />
          <meshStandardMaterial color="#22416d" metalness={0.78} roughness={0.24} envMapIntensity={1.3} />
        </mesh>
      </group>

      {/* 6 Orbiting Asset Pillars */}
      {nodes.map((node, i) => (
        <group key={node.id} ref={(el) => (nodesRef.current[i] = el)}>
          <mesh>
            <icosahedronGeometry args={[0.25, 0]} />
            <meshStandardMaterial color={node.color} metalness={0.82} roughness={0.2} envMapIntensity={1.4} />
          </mesh>
          <line geometry={lineGeometry}>
            <lineBasicMaterial color={node.color} transparent opacity={0.1} />
          </line>
        </group>
      ))}
    </group>
  );
}

function ScrollCameraRig({ progressRef }) {
  const { camera } = useThree();
  const mouse = useRef({ x: 0, y: 0 });
  const smoothP = useRef(0);

  useEffect(() => {
    const onMove = (e) => {
      mouse.current.x = (e.clientX / window.innerWidth - 0.5) * 0.9;
      mouse.current.y = (e.clientY / window.innerHeight - 0.5) * 0.5;
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    smoothP.current += (progressRef.current - smoothP.current) * Math.min(1, d * 7);
    const p = smoothP.current;

    const targetX = mouse.current.x * (1 - p * 0.4);
    const targetY = 0.45 + p * 2.15 - mouse.current.y;
    const targetZ = 10.6 - p * 1.8;

    camera.position.x += (targetX - camera.position.x) * Math.min(1, d * 4);
    camera.position.y += (targetY - camera.position.y) * Math.min(1, d * 4);
    camera.position.z += (targetZ - camera.position.z) * Math.min(1, d * 4);
    camera.lookAt(0, p * 2.1, 0);
  });

  return null;
}

const trustBadges = [
  "SEBI Registered",
  "CDSL DP Member",
  "AMFI ARN 40860",
  "Research Analyst INH000001527",
];

export default function HeroSection() {
  const wrapperRef = useRef(null);
  const progressRef = useRef(0);
  const chapter1Ref = useRef(null);
  const chapter2Ref = useRef(null);
  const progressBarRef = useRef(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el) return undefined;

    // GPU-cull WebGL rendering whenever Hero leaves viewport
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01, rootMargin: "120px" }
    );
    io.observe(el);

    let raf = 0;
    const update = () => {
      const rect = el.getBoundingClientRect();
      const maxScroll = Math.max(1, el.offsetHeight - window.innerHeight);
      const raw = -rect.top / maxScroll;
      const p = Math.max(0, Math.min(1, raw));
      progressRef.current = p;

      // Chapter 1 fades & lifts smoothly between 0 -> 0.52
      if (chapter1Ref.current) {
        const c1 = Math.max(0, 1 - p * 2.15);
        chapter1Ref.current.style.opacity = String(c1);
        chapter1Ref.current.style.transform = `translate3d(0, ${-p * 88}px, 0) scale(${1 - p * 0.06})`;
        chapter1Ref.current.style.pointerEvents = c1 > 0.15 ? "auto" : "none";
      }

      // Chapter 2 rises into focus crisply between 0.30 -> 0.54
      if (chapter2Ref.current) {
        const enter = Math.max(0, Math.min(1, (p - 0.28) / 0.22));
        const exit = Math.max(0, Math.min(1, (1 - p) / 0.14));
        const op = enter * Math.min(1, exit + 0.2);
        chapter2Ref.current.style.opacity = String(op);
        chapter2Ref.current.style.transform = `translate3d(0, ${(1 - enter) * 32}px, 0)`;
      }

      // Thin champagne progress hairline
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${p})`;
      }
      raf = 0;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      io.disconnect();
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section ref={wrapperRef} id="hero" className="relative h-[155vh] sm:h-[175vh]">
      {/* Sticky Full-Viewport 3D Stage */}
      <div
        className="sticky top-0 h-[100svh] w-full flex flex-col justify-between overflow-hidden pt-20 sm:pt-24 pb-8"
        style={{
          background: `
            radial-gradient(ellipse 75% 55% at 50% 25%, rgba(212, 178, 89, 0.16) 0%, transparent 70%),
            radial-gradient(ellipse 65% 60% at 85% 75%, rgba(34, 65, 109, 0.08) 0%, transparent 65%),
            linear-gradient(180deg, #f8fafc 0%, #eef2f7 52%, #ffffff 100%)
          `,
        }}
      >
        {/* Architectural Grid */}
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(15, 23, 42, 0.04) 1px, transparent 1px),
              linear-gradient(90deg, rgba(15, 23, 42, 0.04) 1px, transparent 1px)
            `,
            backgroundSize: "72px 72px",
          }}
        />

        {/* Scroll-Driven 3D WebGL Canvas (GPU-culled offscreen) */}
        <div className="absolute inset-0 pointer-events-none opacity-55 sm:opacity-90">
          <Canvas
            frameloop={inView ? "always" : "never"}
            dpr={[1, 1.5]}
            gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
            camera={{ position: [0, 0.45, 10.6], fov: 42 }}
            style={{ position: "absolute", inset: 0 }}
          >
            <ambientLight intensity={0.85} color="#fffdf7" />
            <directionalLight position={[8, 12, 10]} intensity={2.0} color="#fff9eb" />
            <directionalLight position={[-10, 4, -6]} intensity={1.0} color="#cbd5e1" />
            <Environment resolution={128} frames={1}>
              <Lightformer form="rect" intensity={2.4} color="#fffdf5" position={[0, 8, 4]} scale={[14, 6, 1]} rotation={[Math.PI / 2, 0, 0]} />
              <Lightformer form="circle" intensity={2.2} color="#f5d98e" position={[10, 3, 4]} scale={6} rotation={[0, -Math.PI / 2, 0]} />
              <Lightformer form="rect" intensity={1.5} color="#dbeafe" position={[-10, 2, 2]} scale={[10, 6, 1]} rotation={[0, Math.PI / 2, 0]} />
            </Environment>
            <Suspense fallback={null}>
              <ScrollCameraRig progressRef={progressRef} />
              <FinancialSpire progressRef={progressRef} />
            </Suspense>
          </Canvas>
        </div>

        {/* Soft Readability Veil */}
        <div
          className="absolute inset-0 pointer-events-none z-10"
          style={{
            background:
              "radial-gradient(ellipse 62% 46% at 50% 48%, rgba(255,255,255,0.72) 0%, rgba(248,250,252,0.22) 66%, transparent 100%)",
          }}
        />

        {/* Chapter 1: Primary Hero Copy */}
        <div
          ref={chapter1Ref}
          className="container relative z-20 flex-1 flex items-center justify-center py-6 will-change-transform"
        >
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-gold-200 shadow-elevation-1 text-xs font-semibold tracking-[0.12em] uppercase text-gold-700">
              <span className="w-2 h-2 rounded-full bg-gold-500" aria-hidden="true" />
              28+ Years of Financial Excellence
            </div>

            <h1 className="mt-6 font-display font-semibold text-navy-900 tracking-[-0.04em] leading-[1.03] text-[clamp(2.25rem,1.4rem+3.8vw,4.7rem)]">
              <span className="text-ink-muted font-medium">Empowering</span>{" "}
              Your Financial{" "}
              <span className="text-gold-600">Journey</span>{" "}
              <span className="text-ink-muted font-medium">With</span>{" "}
              Precision &amp; Trust
            </h1>

            <p className="mt-5 text-base sm:text-lg text-ink-2 leading-relaxed max-w-2xl mx-auto">
              From equity broking and derivatives to commodities, mutual funds, IPOs,
              and depository services — multi-asset investing backed by nearly three
              decades of institutional credibility.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Button variant="pill" size="lg" href="#services">
                Explore Our Services
                <svg className="arrow w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Button>
              <Button
                variant="pill-secondary"
                size="lg"
                href="https://live.meon.co.in/ssjfinance/individual"
              >
                Open Trading Account
              </Button>
            </div>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs sm:text-sm font-medium text-ink-muted">
              {trustBadges.map((badge) => (
                <div key={badge} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <svg className="w-4 h-4 text-gold-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{badge}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chapter 2: Revealed as 3D Spire Ascends on Scroll */}
        <div
          ref={chapter2Ref}
          style={{ opacity: 0 }}
          className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none px-6 will-change-transform"
        >
          <div className="max-w-3xl text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-[0.18em] text-gold-700 mb-4">
              Ascending Since 1996
            </span>
            <h2 className="font-display font-semibold text-navy-900 text-[clamp(2rem,1.4rem+2.6vw,3.75rem)] leading-[1.06] tracking-[-0.035em]">
              Built for Clarity.{" "}
              <span className="text-gold-600">Engineered for Growth.</span>
            </h2>
            <p className="mt-4 text-base sm:text-lg text-ink-2 max-w-xl mx-auto">
              Six core asset pillars orbiting one disciplined philosophy —{" "}
              <em className="text-navy-900 font-medium">&ldquo;In your interest, always.&rdquo;</em>
            </p>
          </div>
        </div>

        {/* Scroll Indicator + Progress Hairline */}
        <div className="relative z-20 flex flex-col items-center gap-2 pt-2">
          <a
            href="#about"
            className="inline-flex flex-col items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-ink-muted hover:text-navy-900 transition-colors"
            aria-label="Scroll to About section"
          >
            <span>Scroll to Explore</span>
            <span className="w-px h-6 bg-gradient-to-b from-gold-500 to-transparent" />
          </a>
          <div className="w-28 h-[2px] bg-navy-900/10 rounded-full overflow-hidden">
            <div
              ref={progressBarRef}
              className="h-full w-full bg-gold-500 origin-left"
              style={{ transform: "scaleX(0)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
