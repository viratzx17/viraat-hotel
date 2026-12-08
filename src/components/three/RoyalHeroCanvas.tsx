"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/**
 * Subtle, award-grade Three.js WebGL atmospheric layer layered over the hero
 * architecture image. Adds genuine 3D camera parallax, floating warm champagne-gold
 * dust motes at varying Z depths, and delicate architectural arch wireframe geometry.
 * Automatically disables when `prefers-reduced-motion` is set or WebGL is unsupported.
 */
export function RoyalHeroCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [fallbackMode, setFallbackMode] = useState(() => {
    if (typeof window === "undefined") return false;
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  });

  useEffect(() => {
    if (fallbackMode) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      queueMicrotask(() => setFallbackMode(true));
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0, 12);

    // 1. Subtle architectural champagne-gold rings (inspired by royal Indian dome geometry)
    const archGroup = new THREE.Group();
    const outerRingGeo = new THREE.RingGeometry(4.45, 4.48, 96);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: 0xc8a96a,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
    });
    const outerRing = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRing.position.set(0, 0.2, -3.5);
    archGroup.add(outerRing);

    const innerRingGeo = new THREE.RingGeometry(3.25, 3.268, 72);
    const innerRingMat = new THREE.MeshBasicMaterial({
      color: 0xe0c992,
      transparent: true,
      opacity: 0.09,
      side: THREE.DoubleSide,
    });
    const innerRing = new THREE.Mesh(innerRingGeo, innerRingMat);
    innerRing.position.set(0, 0.2, -2.0);
    archGroup.add(innerRing);

    // Delicate rotated diamond mandala hairline frame
    const diamondPoints = [
      new THREE.Vector3(0, 3.9, 0),
      new THREE.Vector3(3.9, 0, 0),
      new THREE.Vector3(0, -3.9, 0),
      new THREE.Vector3(-3.9, 0, 0),
      new THREE.Vector3(0, 3.9, 0),
    ];
    const diamondGeo = new THREE.BufferGeometry().setFromPoints(diamondPoints);
    const diamondMat = new THREE.LineBasicMaterial({
      color: 0xc8a96a,
      transparent: true,
      opacity: 0.11,
    });
    const diamondLine = new THREE.Line(diamondGeo, diamondMat);
    diamondLine.position.set(0, 0.2, -4.2);
    archGroup.add(diamondLine);

    scene.add(archGroup);

    // 2. Multi-depth warm lantern / champagne dust motes
    const isMobile = width < 768;
    const particleCount = isMobile ? 65 : 140;
    const positions = new Float32Array(particleCount * 3);
    const speeds = new Float32Array(particleCount);
    const phases = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 12;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10 - 1;
      speeds[i] = 0.002 + Math.random() * 0.0045;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const particlesGeo = new THREE.BufferGeometry();
    particlesGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );

    // Soft circular bokeh sprite generated via offscreen canvas
    const spriteCanvas = document.createElement("canvas");
    spriteCanvas.width = 64;
    spriteCanvas.height = 64;
    const ctx = spriteCanvas.getContext("2d");
    if (ctx) {
      const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
      grad.addColorStop(0, "rgba(244, 224, 174, 0.95)");
      grad.addColorStop(0.35, "rgba(200, 169, 106, 0.45)");
      grad.addColorStop(1, "rgba(200, 169, 106, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 64, 64);
    }
    const spriteTex = new THREE.CanvasTexture(spriteCanvas);

    const particlesMat = new THREE.PointsMaterial({
      size: isMobile ? 0.16 : 0.19,
      map: spriteTex,
      transparent: true,
      opacity: 0.62,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particlesGeo, particlesMat);
    scene.add(particles);

    // Interactive cursor parallax state
    const targetMouse = { x: 0, y: 0 };
    const currentMouse = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      targetMouse.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMouse.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      currentMouse.x += (targetMouse.x - currentMouse.x) * 0.04;
      currentMouse.y += (targetMouse.y - currentMouse.y) * 0.04;

      camera.position.x = currentMouse.x * 0.55;
      camera.position.y = currentMouse.y * 0.35;
      camera.lookAt(0, 0, -2);

      archGroup.rotation.z = elapsed * 0.025;
      archGroup.rotation.y = currentMouse.x * 0.18;
      archGroup.rotation.x = -currentMouse.y * 0.12;
      diamondLine.rotation.z = -elapsed * 0.045;

      const posAttr = particlesGeo.getAttribute("position") as THREE.BufferAttribute;
      for (let i = 0; i < particleCount; i++) {
        let y = posAttr.getY(i) + speeds[i];
        const x = posAttr.getX(i) + Math.sin(elapsed * 0.35 + phases[i]) * 0.0012;
        if (y > 6.5) y = -6.5;
        posAttr.setY(i, y);
        posAttr.setX(i, x);
      }
      posAttr.needsUpdate = true;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);
      outerRingGeo.dispose();
      outerRingMat.dispose();
      innerRingGeo.dispose();
      innerRingMat.dispose();
      diamondGeo.dispose();
      diamondMat.dispose();
      particlesGeo.dispose();
      particlesMat.dispose();
      spriteTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [fallbackMode]);

  if (fallbackMode) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C8A96A]/15" />
        <div className="absolute left-1/2 top-1/2 h-[380px] w-[380px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#C8A96A]/10" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-[2]"
    />
  );
}
