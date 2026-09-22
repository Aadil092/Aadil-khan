"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Icon } from "@iconify/react";

interface SkillIcosahedronProps {
  title: string;
  iconName: string;
  colorHex: string;
  accentColor?: string;
  delayOffset?: number;
  isPriority?: boolean;
}

// Global active WebGL context manager to strictly prevent "Too many active WebGL contexts"
let activeWebGLCount = 0;
const MAX_CONCURRENT_WEBGL = 6;

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    const gl =
      canvas.getContext("webgl2") ||
      canvas.getContext("webgl") ||
      canvas.getContext("experimental-webgl");
    return Boolean(gl);
  } catch {
    return false;
  }
}

export default function SkillIcosahedron({
  title,
  iconName,
  colorHex = "#6366f1",
  accentColor = "#22d3ee",
  delayOffset = 0,
  isPriority = false,
}: SkillIcosahedronProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const [useFallback, setUseFallback] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0.006, y: 0.009 });

  // 1. Viewport Intersection Observer: Only load 3D when in viewport
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.15, rootMargin: "50px" }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // 2. Three.js WebGL Lifecycle with Context Quota Protection
  useEffect(() => {
    if (!isVisible) return;

    if (!checkWebGLSupport()) {
      setUseFallback(true);
      return;
    }

    // Limit active WebGL contexts to prevent Chrome GPU context crash (sad face ☹)
    if (!isPriority && activeWebGLCount >= MAX_CONCURRENT_WEBGL) {
      setUseFallback(true);
      return;
    }

    const container = mountRef.current;
    if (!container) return;

    activeWebGLCount++;
    setUseFallback(false);

    let width = container.clientWidth || 140;
    let height = container.clientHeight || 140;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationId = 0;
    let resizeObserver: ResizeObserver | null = null;

    let geometry: THREE.IcosahedronGeometry | null = null;
    let wireGeometry: THREE.IcosahedronGeometry | null = null;
    let material: THREE.MeshStandardMaterial | null = null;
    let wireMaterial: THREE.MeshBasicMaterial | null = null;
    let texture: THREE.CanvasTexture | null = null;
    let spriteMat: THREE.SpriteMaterial | null = null;

    try {
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
      camera.position.z = 7.8;

      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "default",
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      container.appendChild(renderer.domElement);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        cancelAnimationFrame(animationId);
        setUseFallback(true);
      };
      renderer.domElement.addEventListener("webglcontextlost", handleContextLost, false);

      resizeObserver = new ResizeObserver((entries) => {
        for (const entry of entries) {
          const newW = entry.contentRect.width;
          const newH = entry.contentRect.height;
          if (newW > 0 && newH > 0 && renderer) {
            camera.aspect = newW / newH;
            camera.updateProjectionMatrix();
            renderer.setSize(newW, newH);
          }
        }
      });
      resizeObserver.observe(container);

      // Geometry & Materials
      geometry = new THREE.IcosahedronGeometry(2.15, 1);
      wireGeometry = new THREE.IcosahedronGeometry(2.18, 1);

      const mainColor = new THREE.Color(colorHex);
      const highlightColor = new THREE.Color(accentColor);

      material = new THREE.MeshStandardMaterial({
        color: mainColor,
        flatShading: true,
        roughness: 0.2,
        metalness: 0.25,
        emissive: mainColor.clone().multiplyScalar(0.18),
      });

      const mesh = new THREE.Mesh(geometry, material);
      scene.add(mesh);

      wireMaterial = new THREE.MeshBasicMaterial({
        color: highlightColor,
        wireframe: true,
        transparent: true,
        opacity: 0.35,
      });
      const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
      scene.add(wireMesh);

      // Center Icon Badge Sprite
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext("2d");

      const drawBasePlate = () => {
        if (!ctx) return;
        ctx.clearRect(0, 0, 512, 512);

        const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 200);
        grad.addColorStop(0, "rgba(15, 23, 42, 0.96)");
        grad.addColorStop(1, "rgba(7, 11, 22, 0.92)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(256, 256, 185, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 10;
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 18;
        ctx.stroke();
      };

      drawBasePlate();

      texture = new THREE.CanvasTexture(canvas);
      texture.minFilter = THREE.LinearFilter;
      texture.magFilter = THREE.LinearFilter;

      spriteMat = new THREE.SpriteMaterial({
        map: texture,
        transparent: true,
        opacity: 0.99,
        depthTest: false,
      });
      const sprite = new THREE.Sprite(spriteMat);
      sprite.scale.set(2.45, 2.45, 1);
      scene.add(sprite);

      // Safe Iconify Image Loader
      const iconPath = iconName.replace(":", "/");
      const iconUrl = `https://api.iconify.design/${iconPath}.svg`;
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          if (ctx && texture) {
            drawBasePlate();
            ctx.shadowBlur = 0;
            ctx.drawImage(img, 96, 96, 320, 320);
            texture.needsUpdate = true;
          }
        } catch {
          // Safe fallback
        }
      };
      img.onerror = () => {
        if (ctx && texture) {
          drawBasePlate();
          ctx.shadowBlur = 0;
          ctx.fillStyle = "#ffffff";
          ctx.font = "bold 130px -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif";
          ctx.textAlign = "center";
          ctx.textBaseline = "middle";
          ctx.fillText(title.slice(0, 2).toUpperCase(), 256, 260);
          texture.needsUpdate = true;
        }
      };
      img.src = iconUrl;

      // Studio Lighting
      const ambientLight = new THREE.AmbientLight(0xffffff, 1.1);
      scene.add(ambientLight);

      const dirLight1 = new THREE.DirectionalLight(0xffffff, 2.0);
      dirLight1.position.set(6, 6, 6);
      scene.add(dirLight1);

      const dirLight2 = new THREE.DirectionalLight(highlightColor, 1.6);
      dirLight2.position.set(-6, -6, -3);
      scene.add(dirLight2);

      const pointLight = new THREE.PointLight(highlightColor, 1.5, 15);
      pointLight.position.set(0, 0, 4);
      scene.add(pointLight);

      // Event Listeners for Rotation
      const handleMouseEnter = () => {
        isHoveredRef.current = true;
      };
      const handleMouseLeave = () => {
        isHoveredRef.current = false;
        isDraggingRef.current = false;
        targetRotationRef.current = { x: 0, y: 0 };
      };
      const handleMouseDown = (e: MouseEvent) => {
        isDraggingRef.current = true;
        mousePosRef.current = { x: e.clientX, y: e.clientY };
      };
      const handleMouseMove = (e: MouseEvent) => {
        if (isDraggingRef.current) {
          const deltaX = e.clientX - mousePosRef.current.x;
          const deltaY = e.clientY - mousePosRef.current.y;
          mesh.rotation.y += deltaX * 0.022;
          mesh.rotation.x += deltaY * 0.022;
          wireMesh.rotation.y += deltaX * 0.022;
          wireMesh.rotation.x += deltaY * 0.022;
          velocityRef.current = { x: deltaY * 0.004, y: deltaX * 0.004 };
          mousePosRef.current = { x: e.clientX, y: e.clientY };
        } else if (isHoveredRef.current && container) {
          const rect = container.getBoundingClientRect();
          const normX = (e.clientX - rect.left) / rect.width - 0.5;
          const normY = (e.clientY - rect.top) / rect.height - 0.5;
          targetRotationRef.current = { x: normY * 0.4, y: normX * 0.5 };
        }
      };
      const handleMouseUp = () => {
        isDraggingRef.current = false;
      };
      const handleTouchStart = (e: TouchEvent) => {
        if (e.touches.length === 1) {
          isDraggingRef.current = true;
          mousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
      };
      const handleTouchMove = (e: TouchEvent) => {
        if (isDraggingRef.current && e.touches.length === 1) {
          const deltaX = e.touches[0].clientX - mousePosRef.current.x;
          const deltaY = e.touches[0].clientY - mousePosRef.current.y;
          mesh.rotation.y += deltaX * 0.022;
          mesh.rotation.x += deltaY * 0.022;
          wireMesh.rotation.y += deltaX * 0.022;
          wireMesh.rotation.x += deltaY * 0.022;
          velocityRef.current = { x: deltaY * 0.004, y: deltaX * 0.004 };
          mousePosRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        }
      };
      const handleTouchEnd = () => {
        isDraggingRef.current = false;
      };

      const dom = renderer.domElement;
      dom.addEventListener("mouseenter", handleMouseEnter);
      dom.addEventListener("mouseleave", handleMouseLeave);
      dom.addEventListener("mousedown", handleMouseDown);
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      dom.addEventListener("touchstart", handleTouchStart, { passive: true });
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleTouchEnd);

      // Performance.now() animation timer (replaces deprecated THREE.Clock)
      const startTime = performance.now();

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        const elapsed = (performance.now() - startTime) / 1000 + delayOffset;

        const floatY = Math.sin(elapsed * 2.2) * 0.16;
        const floatX = Math.cos(elapsed * 1.5) * 0.08;
        const wobbleZ = Math.sin(elapsed * 1.8) * 0.06;

        mesh.position.set(floatX, floatY, 0);
        mesh.rotation.z = wobbleZ;
        wireMesh.position.set(floatX, floatY, 0);
        wireMesh.rotation.z = wobbleZ;
        sprite.position.set(floatX, floatY, 0);

        if (!isDraggingRef.current) {
          const speedMultiplier = isHoveredRef.current ? 2.2 : 1.0;
          mesh.rotation.y += (0.013 + velocityRef.current.y) * speedMultiplier;
          mesh.rotation.x += (0.008 + velocityRef.current.x) * speedMultiplier;

          if (isHoveredRef.current) {
            mesh.rotation.x += (targetRotationRef.current.x - mesh.rotation.x) * 0.05;
          }

          wireMesh.rotation.y = mesh.rotation.y;
          wireMesh.rotation.x = mesh.rotation.x;

          velocityRef.current.x *= 0.94;
          velocityRef.current.y *= 0.94;
        }

        if (renderer) {
          renderer.render(scene, camera);
        }
      };

      animate();

      return () => {
        activeWebGLCount = Math.max(0, activeWebGLCount - 1);
        cancelAnimationFrame(animationId);

        if (dom) {
          dom.removeEventListener("mouseenter", handleMouseEnter);
          dom.removeEventListener("mouseleave", handleMouseLeave);
          dom.removeEventListener("mousedown", handleMouseDown);
          dom.removeEventListener("touchstart", handleTouchStart);
          dom.removeEventListener("touchmove", handleTouchMove);
          dom.removeEventListener("touchend", handleTouchEnd);
          dom.removeEventListener("webglcontextlost", handleContextLost);
        }
        window.removeEventListener("mousemove", handleMouseMove);
        window.removeEventListener("mouseup", handleMouseUp);

        if (resizeObserver) resizeObserver.disconnect();
        if (geometry) geometry.dispose();
        if (wireGeometry) wireGeometry.dispose();
        if (material) material.dispose();
        if (wireMaterial) wireMaterial.dispose();
        if (texture) texture.dispose();
        if (spriteMat) spriteMat.dispose();

        if (renderer) {
          renderer.dispose();
          if (container && container.contains(renderer.domElement)) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      activeWebGLCount = Math.max(0, activeWebGLCount - 1);
      setUseFallback(true);
    }
  }, [isVisible, title, iconName, colorHex, accentColor, delayOffset, isPriority]);

  if (useFallback || !isVisible) {
    return (
      <div
        ref={mountRef}
        className="relative flex h-32 w-32 xs:h-36 xs:w-36 sm:h-40 sm:w-40 items-center justify-center select-none"
      >
        <div
          className="absolute inset-2 rounded-full blur-xl opacity-40 transition-opacity duration-300 group-hover:opacity-75 animate-pulse"
          style={{ backgroundColor: colorHex }}
        />
        <div
          className="absolute h-28 w-28 xs:h-32 xs:w-32 rounded-full border border-dashed animate-[spin_12s_linear_infinite]"
          style={{ borderColor: accentColor }}
        />
        <div
          className="relative flex h-24 w-24 xs:h-28 xs:w-28 items-center justify-center rounded-full border-2 bg-gradient-to-b from-slate-900/90 to-slate-950/95 shadow-xl backdrop-blur-md transition-transform duration-300 hover:scale-105"
          style={{ borderColor: accentColor }}
        >
          <Icon icon={iconName} className="text-3xl xs:text-4xl transition-transform group-hover:scale-110" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="relative flex h-32 w-32 xs:h-36 xs:w-36 sm:h-40 sm:w-40 cursor-grab items-center justify-center active:cursor-grabbing select-none"
    />
  );
}
