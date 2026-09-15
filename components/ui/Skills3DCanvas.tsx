"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export interface SkillNode {
  name: string;
  type: "language" | "framework" | "database" | "tool";
  color: string;
  badgeBg: string;
  borderColor: string;
}

const SKILLS_LANGUAGES: SkillNode[] = [
  // Programming Languages
  { name: "JavaScript", type: "language", color: "#facc15", badgeBg: "rgba(250, 204, 21, 0.15)", borderColor: "#facc15" },
  { name: "TypeScript", type: "language", color: "#60a5fa", badgeBg: "rgba(96, 165, 250, 0.15)", borderColor: "#60a5fa" },
  { name: "Python", type: "language", color: "#38bdf8", badgeBg: "rgba(56, 189, 248, 0.15)", borderColor: "#38bdf8" },
  { name: "C++", type: "language", color: "#818cf8", badgeBg: "rgba(129, 140, 248, 0.15)", borderColor: "#818cf8" },
  { name: "HTML5", type: "language", color: "#f97316", badgeBg: "rgba(249, 115, 22, 0.15)", borderColor: "#f97316" },
  { name: "CSS3", type: "language", color: "#38bdf8", badgeBg: "rgba(56, 189, 248, 0.15)", borderColor: "#38bdf8" },
  { name: "SQL", type: "language", color: "#c084fc", badgeBg: "rgba(192, 132, 252, 0.15)", borderColor: "#c084fc" },

  // Frameworks & Libraries
  { name: "React.js", type: "framework", color: "#22d3ee", badgeBg: "rgba(34, 211, 238, 0.15)", borderColor: "#22d3ee" },
  { name: "Next.js", type: "framework", color: "#ffffff", badgeBg: "rgba(255, 255, 255, 0.15)", borderColor: "#e2e8f0" },
  { name: "Node.js", type: "framework", color: "#4ade80", badgeBg: "rgba(74, 222, 128, 0.15)", borderColor: "#4ade80" },
  { name: "Express.js", type: "framework", color: "#cbd5e1", badgeBg: "rgba(203, 213, 225, 0.15)", borderColor: "#94a3b8" },
  { name: "Tailwind CSS", type: "framework", color: "#06b6d4", badgeBg: "rgba(6, 182, 212, 0.15)", borderColor: "#06b6d4" },

  // Databases & Backend
  { name: "MongoDB", type: "database", color: "#34d399", badgeBg: "rgba(52, 211, 153, 0.15)", borderColor: "#34d399" },
  { name: "PostgreSQL", type: "database", color: "#818cf8", badgeBg: "rgba(129, 140, 248, 0.15)", borderColor: "#818cf8" },
  { name: "Prisma ORM", type: "database", color: "#a78bfa", badgeBg: "rgba(167, 139, 250, 0.15)", borderColor: "#a78bfa" },

  // Tools & APIs
  { name: "Git & GitHub", type: "tool", color: "#f43f5e", badgeBg: "rgba(244, 63, 94, 0.15)", borderColor: "#f43f5e" },
  { name: "REST APIs", type: "tool", color: "#ec4899", badgeBg: "rgba(236, 72, 153, 0.15)", borderColor: "#ec4899" },
  { name: "Three.js", type: "tool", color: "#e879f9", badgeBg: "rgba(232, 121, 249, 0.15)", borderColor: "#e879f9" },
  { name: "Docker", type: "tool", color: "#38bdf8", badgeBg: "rgba(56, 189, 248, 0.15)", borderColor: "#38bdf8" },
];

export default function Skills3DCanvas({
  activeFilter = "All",
}: {
  activeFilter?: string;
}) {
  const mountRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const previousMousePositionRef = useRef({ x: 0, y: 0 });
  const rotationVelocityRef = useRef({ x: 0.0015, y: 0.0025 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 700;
    const height = container.clientHeight || 540;

    // 1. Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 25;

    // 2. WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 3. Main 3D Ball Group
    const ballGroup = new THREE.Group();
    scene.add(ballGroup);

    // 4. Glowing 3D Ball Core Mesh & Particles
    const ballRadius = 8.2;
    const particleCount = 360;
    const sphereGeo = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const color1 = new THREE.Color("#6366f1"); // Indigo
    const color2 = new THREE.Color("#06b6d4"); // Cyan
    const color3 = new THREE.Color("#a855f7"); // Purple

    const phi = Math.PI * (3 - Math.sqrt(5)); // Golden ratio angle

    for (let i = 0; i < particleCount; i++) {
      const y = 1 - (i / (particleCount - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * i;

      const x = Math.cos(theta) * radiusAtY * ballRadius;
      const z = Math.sin(theta) * radiusAtY * ballRadius;
      const py = y * ballRadius;

      positions[i * 3] = x;
      positions[i * 3 + 1] = py;
      positions[i * 3 + 2] = z;

      const mixed = color1.clone().lerp(i % 2 === 0 ? color2 : color3, Math.random() * 0.8);
      colors[i * 3] = mixed.r;
      colors[i * 3 + 1] = mixed.g;
      colors[i * 3 + 2] = mixed.b;
    }

    sphereGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    sphereGeo.setAttribute("color", new THREE.BufferAttribute(colors, 3));

    const sphereMat = new THREE.PointsMaterial({
      size: 0.18,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      blending: THREE.AdditiveBlending,
    });
    const pointsBall = new THREE.Points(sphereGeo, sphereMat);
    ballGroup.add(pointsBall);

    // 5. Connective Constellation Line Lattice
    const lineGeo = new THREE.BufferGeometry();
    const linePositions: number[] = [];
    for (let i = 0; i < particleCount; i += 3) {
      for (let j = i + 1; j < Math.min(i + 9, particleCount); j++) {
        const x1 = positions[i * 3];
        const y1 = positions[i * 3 + 1];
        const z1 = positions[i * 3 + 2];
        const x2 = positions[j * 3];
        const y2 = positions[j * 3 + 1];
        const z2 = positions[j * 3 + 2];

        const dist = Math.sqrt((x1 - x2) ** 2 + (y1 - y2) ** 2 + (z1 - z2) ** 2);
        if (dist < 3.0) {
          linePositions.push(x1, y1, z1, x2, y2, z2);
        }
      }
    }
    lineGeo.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.22,
      blending: THREE.AdditiveBlending,
    });
    const linesMesh = new THREE.LineSegments(lineGeo, lineMat);
    ballGroup.add(linesMesh);

    // 6. Dual Cosmic Orbit Rings
    const createOrbitRing = (radius: number, colorHex: number, rotX: number, rotY: number) => {
      const ringGeo = new THREE.RingGeometry(radius, radius + 0.06, 80);
      const ringMat = new THREE.MeshBasicMaterial({
        color: colorHex,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.4,
        blending: THREE.AdditiveBlending,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = rotX;
      ring.rotation.y = rotY;
      return ring;
    };

    const ringA = createOrbitRing(9.4, 0x06b6d4, Math.PI / 3, 0);
    const ringB = createOrbitRing(9.8, 0xa855f7, -Math.PI / 3.5, Math.PI / 5);
    ballGroup.add(ringA);
    ballGroup.add(ringB);

    // 7. High-Res 3D Language Badges on the Ball Surface
    const labelsGroup = new THREE.Group();
    ballGroup.add(labelsGroup);

    const sprites: { sprite: THREE.Sprite; skill: SkillNode; initialScale: THREE.Vector3 }[] = [];

    // Helper: Canvas Texture for crisp high-DPI text badges
    const renderBadgeCanvas = (skill: SkillNode) => {
      const canvas = document.createElement("canvas");
      canvas.width = 360;
      canvas.height = 110;
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Pill background
        const x = 12;
        const y = 12;
        const w = 336;
        const h = 86;
        const r = 26;

        ctx.fillStyle = "rgba(7, 11, 22, 0.92)";
        ctx.strokeStyle = skill.borderColor;
        ctx.lineWidth = 4;

        ctx.beginPath();
        ctx.moveTo(x + r, y);
        ctx.lineTo(x + w - r, y);
        ctx.quadraticCurveTo(x + w, y, x + w, y + r);
        ctx.lineTo(x + w, y + h - r);
        ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
        ctx.lineTo(x + r, y + h);
        ctx.quadraticCurveTo(x, y + h, x, y + h - r);
        ctx.lineTo(x, y + r);
        ctx.quadraticCurveTo(x, y, x + r, y);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();

        // Inner glowing dot
        ctx.fillStyle = skill.color;
        ctx.beginPath();
        ctx.arc(42, 55, 9, 0, Math.PI * 2);
        ctx.fill();

        // Skill / Language Text
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 32px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
        ctx.textAlign = "left";
        ctx.textBaseline = "middle";
        ctx.fillText(skill.name, 64, 56);
      }
      return canvas;
    };

    const count = SKILLS_LANGUAGES.length;
    SKILLS_LANGUAGES.forEach((skill, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = phi * (i * 2.38);

      const r = ballRadius + 0.6;
      const px = Math.cos(theta) * radiusAtY * r;
      const pz = Math.sin(theta) * radiusAtY * r;
      const py = y * r;

      const canvas = renderBadgeCanvas(skill);
      const texture = new THREE.CanvasTexture(canvas);
      texture.minFilter = THREE.LinearFilter;

      const spriteMat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: 0.95,
        depthWrite: false,
      });

      const sprite = new THREE.Sprite(spriteMat);
      sprite.position.set(px, py, pz);
      sprite.scale.set(3.8, 1.16, 1);

      labelsGroup.add(sprite);
      sprites.push({ sprite, skill, initialScale: new THREE.Vector3(3.8, 1.16, 1) });
    });

    // 8. Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.0);
    scene.add(ambientLight);

    // 9. Interactive Drag & Touch Controls
    const handleMouseDown = (e: MouseEvent) => {
      isDraggingRef.current = true;
      previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (isDraggingRef.current) {
        const deltaX = e.clientX - previousMousePositionRef.current.x;
        const deltaY = e.clientY - previousMousePositionRef.current.y;

        ballGroup.rotation.y += deltaX * 0.0055;
        ballGroup.rotation.x += deltaY * 0.0055;

        rotationVelocityRef.current = {
          x: deltaY * 0.0007,
          y: deltaX * 0.0007,
        };

        previousMousePositionRef.current = { x: e.clientX, y: e.clientY };
      }
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDraggingRef.current = true;
        previousMousePositionRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (isDraggingRef.current && e.touches.length === 1) {
        const deltaX = e.touches[0].clientX - previousMousePositionRef.current.x;
        const deltaY = e.touches[0].clientY - previousMousePositionRef.current.y;

        ballGroup.rotation.y += deltaX * 0.006;
        ballGroup.rotation.x += deltaY * 0.006;

        rotationVelocityRef.current = {
          x: deltaY * 0.0007,
          y: deltaX * 0.0007,
        };

        previousMousePositionRef.current = {
          x: e.touches[0].clientX,
          y: e.touches[0].clientY,
        };
      }
    };

    const handleTouchEnd = () => {
      isDraggingRef.current = false;
    };

    const dom = renderer.domElement;
    dom.addEventListener("mousedown", handleMouseDown);
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseup", handleMouseUp);
    dom.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    window.addEventListener("touchend", handleTouchEnd);

    // 10. Resize
    const handleResize = () => {
      if (!container) return;
      const newW = container.clientWidth;
      const newH = container.clientHeight;
      camera.aspect = newW / newH;
      camera.updateProjectionMatrix();
      renderer.setSize(newW, newH);
    };
    window.addEventListener("resize", handleResize);

    // 11. Animation Loop
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Auto Rotation & Inertia
      if (!isDraggingRef.current) {
        ballGroup.rotation.y += 0.0022 + rotationVelocityRef.current.y;
        ballGroup.rotation.x += rotationVelocityRef.current.x;

        rotationVelocityRef.current.x *= 0.94;
        rotationVelocityRef.current.y *= 0.94;
      }

      // Orbital Spin
      ringA.rotation.z = elapsed * 0.18;
      ringB.rotation.z = -elapsed * 0.14;

      // Filter Highlighting
      sprites.forEach(({ sprite, skill }) => {
        const matches =
          activeFilter === "All" ||
          (activeFilter === "Languages" && skill.type === "language") ||
          (activeFilter === "Frontend" && (skill.type === "framework" || skill.type === "language")) ||
          (activeFilter === "Backend" && (skill.type === "framework" || skill.type === "database")) ||
          (activeFilter === "Tools" && skill.type === "tool");

        sprite.material.opacity = matches ? 0.98 : 0.2;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      dom.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      dom.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
      window.removeEventListener("resize", handleResize);

      sphereGeo.dispose();
      sphereMat.dispose();
      lineGeo.dispose();
      lineMat.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [activeFilter]);

  return (
    <div className="relative flex h-[480px] w-full items-center justify-center overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-b from-[#090d16]/80 to-[#030712]/90 shadow-[0_0_50px_rgba(99,102,241,0.08)] backdrop-blur-2xl sm:h-[560px]">
      {/* Three.js 3D Ball Container */}
      <div
        ref={mountRef}
        className="h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* Floating Instructions Indicator */}
      <div className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 rounded-full border border-indigo-500/30 bg-slate-950/85 px-4 py-1.5 shadow-lg backdrop-blur-xl">
        <p className="flex items-center gap-2 font-mono text-[11px] font-semibold text-cyan-300">
          <span className="h-2 w-2 animate-ping rounded-full bg-cyan-400" />
          Drag or swipe 3D Language Ball to rotate
        </p>
      </div>
    </div>
  );
}
