import { useMemo, useRef, useEffect, useState, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import Button from "../ui/Button";

function CTASculpture() {
  const knotRef = useRef();

  const particlePositions = useMemo(() => {
    const count = 120;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = ((i * 7) % 28) - 14;
      arr[i * 3 + 1] = ((i * 11) % 14) - 7;
      arr[i * 3 + 2] = -((i % 8) * 0.9 + 1.5);
    }
    return arr;
  }, []);

  useFrame((_, delta) => {
    const d = Math.min(delta, 0.05);
    if (knotRef.current) {
      knotRef.current.rotation.y += d * 0.12;
      knotRef.current.rotation.x += d * 0.06;
    }
  });

  return (
    <group>
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={120}
            itemSize={3}
            array={particlePositions}
          />
        </bufferGeometry>
        <pointsMaterial color="#a8842a" size={0.07} transparent opacity={0.35} sizeAttenuation />
      </points>

      <group ref={knotRef} position={[0, 0, -3.5]}>
        <mesh>
          <torusKnotGeometry args={[2.5, 0.4, 96, 18, 2, 3]} />
          <meshStandardMaterial
            color="#d4b259"
            metalness={0.85}
            roughness={0.18}
            transparent
            opacity={0.48}
            envMapIntensity={1.5}
          />
        </mesh>
        <mesh>
          <torusKnotGeometry args={[2.85, 0.05, 80, 12, 3, 2]} />
          <meshBasicMaterial color="#1e3a5f" wireframe transparent opacity={0.16} />
        </mesh>
      </group>
    </group>
  );
}

export default function FinalCTA() {
  const sectionRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.01, rootMargin: "220px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative section overflow-hidden border-t border-line"
      style={{
        background: `
          radial-gradient(ellipse 68% 58% at 50% 45%, rgba(212, 178, 89, 0.16) 0%, transparent 72%),
          linear-gradient(180deg, #f7efd7 0%, #f5f7fa 45%, #eef2f7 100%)
        `,
      }}
    >
      {/* GPU-Culled 3D Background */}
      <div className="absolute inset-0 pointer-events-none opacity-65">
        <Canvas
          frameloop={inView ? "always" : "never"}
          dpr={[1, 1.5]}
          gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
          camera={{ position: [0, 0, 10], fov: 46 }}
          style={{ position: "absolute", inset: 0 }}
        >
          <ambientLight intensity={0.85} color="#fffdf7" />
          <directionalLight position={[10, 12, 10]} intensity={1.8} color="#fff9eb" />
          <directionalLight position={[-10, 6, -6]} intensity={0.9} color="#dbeafe" />
          <Environment resolution={128} frames={1}>
            <Lightformer form="rect" intensity={2.2} color="#ffffff" position={[0, 8, 4]} scale={[12, 6, 1]} rotation={[Math.PI / 2, 0, 0]} />
            <Lightformer form="circle" intensity={2.0} color="#f5d98e" position={[10, 2, 4]} scale={5} rotation={[0, -Math.PI / 2, 0]} />
          </Environment>
          <Suspense fallback={null}>
            <CTASculpture />
          </Suspense>
        </Canvas>
      </div>

      {/* Readability Veil */}
      <div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background:
            "radial-gradient(ellipse 60% 52% at 50% 50%, rgba(255,255,255,0.78) 0%, rgba(248,250,252,0.2) 70%, transparent 100%)",
        }}
      />

      <div className="container relative z-20 text-center max-w-4xl mx-auto">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/90 border border-gold-200 shadow-elevation-1 text-gold-700 text-xs font-semibold tracking-[0.1em] uppercase mb-7">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gold-500 opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-gold-500" />
          </span>
          Start Your Financial Journey
        </div>

        <h2 className="font-display font-semibold text-navy-900 text-[clamp(2.15rem,1.45rem+2.8vw,4rem)] leading-[1.06] tracking-[-0.035em]">
          Let&apos;s Build Your{" "}
          <span className="text-gold-600">Financial Future</span>, Together
        </h2>

        <p className="mt-5 text-base sm:text-lg text-ink-2 max-w-2xl mx-auto leading-relaxed">
          Connect with SSJ Finance for seamless multi-asset investing, research-backed
          perspectives, and dedicated relationship support backed by 28+ years of trust.
        </p>

        <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <Button variant="pill" size="lg" href="https://live.meon.co.in/ssjfinance/individual">
            Open Trading Account
            <svg className="arrow w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Button>
          <Button variant="pill-dark" size="lg" href="mailto:customercare@ssjfinance.com">
            Speak to an Advisor
          </Button>
        </div>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-6 text-sm font-medium text-ink-2">
          <a
            href="tel:18001020077"
            className="inline-flex items-center gap-2 hover:text-gold-700 transition-colors"
          >
            <svg className="w-4 h-4 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            <span>Toll Free: 1800 102 0077</span>
          </a>
          <span className="hidden sm:inline text-silver-400" aria-hidden="true">|</span>
          <a
            href="mailto:customercare@ssjfinance.com"
            className="inline-flex items-center gap-2 hover:text-gold-700 transition-colors"
          >
            <svg className="w-4 h-4 text-gold-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            <span>customercare@ssjfinance.com</span>
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-line flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-ink-muted font-mono">
          <span>SEBI: INZ000178436</span>
          <span>CDSL DP: IN-DP-109-2015</span>
          <span>AMFI ARN: 40860</span>
          <span>RA: INH000001527</span>
        </div>
      </div>
    </section>
  );
}
