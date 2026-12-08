"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Visually consistent CSS 3D atmospheric fallback shown while Three.js loads,
 * when `prefers-reduced-motion: reduce` is enabled, or if a device cannot
 * initialize a WebGL context.
 */
export function RoyalHeroFallback({ animated = true }: { animated?: boolean }) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden perspective-1200"
    >
      <div
        className={`absolute left-1/2 top-1/2 h-[min(78vw,540px)] w-[min(78vw,540px)] rounded-full border border-[#C8A96A]/22 ${
          animated
            ? "animate-viraat-orbit-cw"
            : "-translate-x-1/2 -translate-y-1/2"
        }`}
      />
      <div
        className={`absolute left-1/2 top-1/2 h-[min(58vw,390px)] w-[min(58vw,390px)] rounded-full border border-[#E0C992]/15 ${
          animated
            ? "animate-viraat-orbit-ccw"
            : "-translate-x-1/2 -translate-y-1/2"
        }`}
      />
      <div
        className={`absolute left-1/2 top-1/2 h-[min(52vw,340px)] w-[min(52vw,340px)] border border-[#C8A96A]/15 ${
          animated
            ? "animate-viraat-orbit-ccw"
            : "-translate-x-1/2 -translate-y-1/2 rotate-45"
        }`}
      />
    </div>
  );
}

/**
 * Award-grade Three.js WebGL atmospheric layer over the hero architecture.
 * Optimized for both desktop AND mobile GPUs:
 * - Portrait-aware camera framing & arch scaling (never crops rings on phones)
 * - Graceful antialias retry + CSS 3D fallback if WebGL is unavailable
 * - ResizeObserver + visualViewport + orientationchange dynamic sizing
 * - webglcontextlost / webglcontextrestored lifecycle handling
 * - IntersectionObserver + Page Visibility pausing when offscreen
 * - Delta-time normalized animation (identical speed at 60Hz, 90Hz & 120Hz)
 * - Subtle autonomous 3D breathing motion + passive touch/cursor parallax
 */
export function RoyalHeroCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) {
      queueMicrotask(() => {
        setReducedMotion(true);
        setFallbackMode(true);
      });
      return;
    }

    // Attempt WebGL init with antialias first, retrying without antialias on constrained mobile GPUs
    let renderer: THREE.WebGLRenderer | null = null;
    for (const opts of [
      { antialias: true, alpha: true, powerPreference: "default" as const },
      { antialias: false, alpha: true, powerPreference: "low-power" as const },
    ]) {
      try {
        renderer = new THREE.WebGLRenderer({
          ...opts,
          depth: false,
          stencil: false,
          failIfMajorPerformanceCaveat: false,
        });
        break;
      } catch {
        renderer = null;
      }
    }

    if (!renderer) {
      queueMicrotask(() => setFallbackMode(true));
      return;
    }

    const activeRenderer = renderer;
    const canvas = activeRenderer.domElement;
    canvas.style.display = "block";
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.pointerEvents = "none";

    activeRenderer.setClearColor(0x000000, 0);
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(0, 0, 12);

    // 1. Subtle architectural champagne-gold 3D dome / mandala geometry
    const archGroup = new THREE.Group();
    archGroup.position.set(0, 0.15, -3.2);

    const outerRingGeo = new THREE.RingGeometry(4.42, 4.48, 96);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xc8a96a,
      transparent: true,
      opacity: 0.2,
      side: THREE.DoubleSide,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    archGroup.add(outerRing);

    const midRingGeo = new THREE.RingGeometry(3.85, 3.88, 84);
    const midRingMat = new THREE.MeshBasicMaterial({
      color: 0xd9bd82,
      transparent: true,
      opacity: 0.11,
      side: THREE.DoubleSide,
    });
    const midRing = new THREE.Mesh(midRingGeo, midRingMat);
    midRing.position.z = 0.6;
    archGroup.add(midRing);

    const innerRingGeo = new THREE.RingGeometry(3.18, 3.22, 72);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xe0c992,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.z = 1.25;
    archGroup.add(innerRing);

    // Dual counter-rotating diamond mandala hairline frames (gives 8-point royal star silhouette)
    const makeSquareLine = (radius: number, opacity: number, z: number) => {
      const pts = [
        new THREE.Vector3(0, radius, 0),
        new THREE.Vector3(radius, 0, 0),
        new THREE.Vector3(0, -radius, 0),
        new THREE.Vector3(-radius, 0, 0),
        new THREE.Vector3(0, radius, 0),
      ];
      const geo = new THREE.BufferGeometry().setFromPoints(pts);
      const mat = new THREE.LineBasicMaterial({
        color: 0xc8a96a,
        transparent: true,
        opacity,
      });
      const line = new THREE.Line(geo, mat);
      line.position.z = z;
      return { line, geo, mat };
    };

    const diamondA = makeSquareLine(3.95, 0.18, -0.6);
    const diamondB = makeSquareLine(3.55, 0.13, 0.35);
    diamondB.line.rotation.z = Math.PI / 4;
    archGroup.add(diamondA.line, diamondB.line);

    scene.add(archGroup);

    // 2. Multi-depth warm lantern / champagne bokeh dust motes
    const initialW = container.clientWidth || window.innerWidth;
    const isSmallScreen = initialW < 768;
    const particleCount = isSmallScreen ? 75 : 135;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 9 - 1;
      // Units per second (delta-normalized)
      speeds[i] = 0.14 + Math.random() * 0.28;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const ctx = spriteCanvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(248, 232, 188, 1)");
      grad.addColorStop(0.35, "rgba(214, 181, 114, 0.55)");
      grad.addColorStop(1, "rgba(200, 169, 106, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const spriteTex = new THREE.CanvasTexture(spriteCanvas);

    const particlesMat = new THREE.PointsMaterial({
      size: 0.22,
      map: spriteTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Responsive sizing & portrait-safe framing so 3D geometry is NEVER cropped on mobile
    let baseCameraZ = 12;
    const updateSize = () => {
      const w = Math.max(1, Math.round(container.clientWidth || window.innerWidth));
      const h = Math.max(1, Math.round(container.clientHeight || window.innerHeight));
      const aspect = w / h;
      const dpr = Math.min(window.devicePixelRatio || 1, w < 768 ? 1.5 : 1.75);

      activeRenderer.setPixelRatio(dpr);
      activeRenderer.setSize(w, h, false);
      camera.aspect = aspect;

      if (aspect < 0.75) {
        // Portrait phones (iPhone / Android): fit outer ring diameter cleanly inside width
        baseCameraZ = 13.5;
        const visibleHalfHeight = (baseCameraZ + 3.2) * Math.tan((42 * Math.PI) / 360);
        const visibleHalfWidth = visibleHalfHeight * aspect;
        const targetScale = Math.max(0.46, Math.min(0.88, (visibleHalfWidth * 0.88) / 4.48));
        archGroup.scale.setScalar(targetScale);
        particlesMat.size = 0.26;
        outerRingMat.opacity = 0.25;
        diamondA.mat.opacity = 0.22;
      } else if (aspect < 1.15) {
        // Square / portrait tablets
        baseCameraZ = 12.8;
        archGroup.scale.setScalar(0.82);
        particlesMat.size = 0.23;
        outerRingMat.opacity = 0.2;
        diamondA.mat.opacity = 0.17;
      } else {
        // Landscape desktop & laptops
        baseCameraZ = 12;
        archGroup.scale.setScalar(1);
        particlesMat.size = 0.21;
        outerRingMat.opacity = 0.16;
        diamondA.mat.opacity = 0.13;
      }

      camera.position.z = baseCameraZ;
      camera.updateProjectionMatrix();
    };

    updateSize();

    const resizeObserver =
      typeof ResizeObserver !== "undefined"
        ? new ResizeObserver(() => updateSize())
        : null;
    resizeObserver?.observe(container);

    const onWindowResize = () => updateSize();
    window.addEventListener("resize", onWindowResize, { passive: true });
    window.addEventListener("orientationchange", onWindowResize, { passive: true });
    window.visualViewport?.addEventListener("resize", onWindowResize, {
      passive: true,
    });

    // Subtle interactive cursor & passive touch parallax (never intercepts scroll)
    const targetInput = { x: 0, y: 0 };
    const currentInput = { x: 0, y: 0 };
    let lastTouchTime = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetInput.x = (e.clientX / w - 0.5) * 2;
      targetInput.y = -(e.clientY / h - 0.5) * 2;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const touch = e.touches[0];
      if (!touch) return;
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      targetInput.x = (touch.clientX / w - 0.5) * 1.4;
      targetInput.y = -(touch.clientY / h - 0.5) * 1.1;
      lastTouchTime = performance.now();
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });

    // Pause animation when offscreen, tab hidden, or WebGL context lost
    let isVisible = true;
    let isTabActive = !document.hidden;
    let isContextLost = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const stopLoop = () => {
      if (frameId) {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };

    const animate = (now: number) => {
      if (!isVisible || !isTabActive || isContextLost) {
        frameId = 0;
        return;
      }
      frameId = requestAnimationFrame(animate);

      const delta = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      elapsed += delta;

      // Gently return touch target to neutral after finger lifts so autonomous 3D orbit flows cleanly
      if (lastTouchTime > 0 && now - lastTouchTime > 1600) {
        targetInput.x *= 0.96;
        targetInput.y *= 0.96;
      }

      const smoothing = 1 - Math.pow(0.08, delta);
      currentInput.x += (targetInput.x - currentInput.x) * smoothing;
      currentInput.y += (targetInput.y - currentInput.y) * smoothing;

      // Subtle continuous breathing 3D camera motion (makes 3D clearly alive on mobile too)
      const autoX = Math.sin(elapsed * 0.36) * 0.34;
      const autoY = Math.cos(elapsed * 0.27) * 0.22;

      camera.position.x = autoX + currentInput.x * 0.55;
      camera.position.y = autoY + currentInput.y * 0.35;
      camera.position.z = baseCameraZ + Math.sin(elapsed * 0.22) * 0.22;
      camera.lookAt(0, 0, -2.4);

      archGroup.rotation.z = elapsed * 0.045;
      archGroup.rotation.y = Math.sin(elapsed * 0.42) * 0.14 + currentInput.x * 0.22;
      archGroup.rotation.x = Math.cos(elapsed * 0.31) * 0.09 - currentInput.y * 0.15;
      midRing.rotation.x = Math.sin(elapsed * 0.5) * 0.12;
      diamondA.line.rotation.z = -elapsed * 0.075;
      diamondB.line.rotation.z = Math.PI / 4 + elapsed * 0.055;

      const posAttr = particlesGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i) + speeds[i] * delta;
        const x =
          posAttr.getX(i) + Math.sin(elapsed * 0.45 + phases[i]) * 0.075 * delta;
        if (y > 6.5) y = -6.5;
        posAttr.setY(i, y);
        posAttr.setX(i, x);
      }
      posAttr.needsUpdate = true;

      activeRenderer.render(scene, camera);
    };

    const startLoop = () => {
      if (!frameId && isVisible && isTabActive && !isContextLost) {
        lastTime = performance.now();
        frameId = requestAnimationFrame(animate);
      }
    };

    const intersectionObserver =
      typeof IntersectionObserver !== "undefined"
        ? new IntersectionObserver(
            (entries) => {
              isVisible = Boolean(entries[0]?.isIntersecting);
              if (isVisible) startLoop();
              else stopLoop();
            },
            { threshold: 0.01 }
          )
        : null;
    intersectionObserver?.observe(container);

    const onVisibilityChange = () => {
      isTabActive = !document.hidden;
      if (isTabActive) startLoop();
      else stopLoop();
    };
    document.addEventListener("visibilitychange", onVisibilityChange);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      stopLoop();
      setFallbackMode(true);
    };
    const onContextRestored = () => {
      isContextLost = false;
      setFallbackMode(false);
      updateSize();
      startLoop();
    };
    canvas.addEventListener("webglcontextlost", onContextLost, false);
    canvas.addEventListener("webglcontextrestored", onContextRestored, false);

    // Handle live changes to user's OS reduced-motion setting
    const onMotionPrefChange = (e: MediaQueryListEvent) => {
      if (e.matches) {
        stopLoop();
        setReducedMotion(true);
        setFallbackMode(true);
      }
    };
    mq.addEventListener?.("change", onMotionPrefChange);

    startLoop();

    return () => {
      stopLoop();
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      window.removeEventListener("resize", onWindowResize);
      window.removeEventListener("orientationchange", onWindowResize);
      window.visualViewport?.removeEventListener("resize", onWindowResize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("touchmove", handleTouchMove);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      canvas.removeEventListener("webglcontextrestored", onContextRestored);
      mq.removeEventListener?.("change", onMotionPrefChange);

      outerRingGeo.dispose();
      outerRingMat.dispose();
      midRingGeo.dispose();
      midRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      diamondA.geo.dispose();
      diamondA.mat.dispose();
      diamondB.geo.dispose();
      diamondB.mat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      spriteTex.dispose();
      activeRenderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  if (fallbackMode) {
    return <RoyalHeroFallback animated={!reducedMotion} />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2] overflow-hidden"
    />
  );
}
