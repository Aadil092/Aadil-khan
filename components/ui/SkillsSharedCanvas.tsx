"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import * as THREE from "three";
import { Icon } from "@iconify/react";

export interface SkillItem {
  title: string;
  icon: string;
  category: "Languages" | "Frontend" | "Backend" | "Databases & Tools";
  level: number;
  color: string;
  colorHex: string;
  accentColor: string;
}

interface CardState {
  scene: THREE.Scene;
  mesh: THREE.Mesh;
  wireMesh: THREE.Mesh;
  sprite: THREE.Sprite;
  velocity: { x: number; y: number };
  targetTilt: { x: number; y: number };
  isHovered: boolean;
  isDragging: boolean;
  lastMouse: { x: number; y: number };
  delayOffset: number;
}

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

export function useSkills3DManager(skills: SkillItem[]) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cardElementsRef = useRef<Map<string, HTMLElement>>(new Map());
  const cardStatesRef = useRef<Map<string, CardState>>(new Map());
  const [webglSupported, setWebglSupported] = useState(true);

  // Setup DOM interaction listeners on registered element
  const registerCard = useCallback((title: string, el: HTMLElement | null) => {
    if (el) {
      cardElementsRef.current.set(title, el);

      const handleMouseEnter = () => {
        const s = cardStatesRef.current.get(title);
        if (s) s.isHovered = true;
      };

      const handleMouseLeave = () => {
        const s = cardStatesRef.current.get(title);
        if (s) {
          s.isHovered = false;
          s.isDragging = false;
          s.targetTilt = { x: 0, y: 0 };
        }
      };

      const handleMouseDown = (e: MouseEvent) => {
        const s = cardStatesRef.current.get(title);
        if (s) {
          s.isDragging = true;
          s.lastMouse = { x: e.clientX, y: e.clientY };
        }
      };

      const handleTouchStart = (e: TouchEvent) => {
        if (e.touches.length === 1) {
          const s = cardStatesRef.current.get(title);
          if (s) {
            s.isDragging = true;
            s.lastMouse = { x: e.touches[0].clientX, y: e.touches[0].clientY };
          }
        }
      };

      el.addEventListener("mouseenter", handleMouseEnter);
      el.addEventListener("mouseleave", handleMouseLeave);
      el.addEventListener("mousedown", handleMouseDown);
      el.addEventListener("touchstart", handleTouchStart, { passive: true });
    } else {
      cardElementsRef.current.delete(title);
    }
  }, []);

  useEffect(() => {
    const isSupported = checkWebGLSupport();
    setWebglSupported(isSupported);
    if (!isSupported) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationId = 0;

    const geometriesToDispose: THREE.BufferGeometry[] = [];
    const materialsToDispose: THREE.Material[] = [];
    const texturesToDispose: THREE.Texture[] = [];

    try {
      // 1. Single Shared High-Performance WebGL Renderer (1 context total!)
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setScissorTest(true);

      const handleContextLost = (e: Event) => {
        e.preventDefault();
        cancelAnimationFrame(animationId);
      };
      canvas.addEventListener("webglcontextlost", handleContextLost, false);

      // Global window mouse/touch move and up listeners for active dragging
      const handleWindowMouseMove = (e: MouseEvent) => {
        cardStatesRef.current.forEach((state, title) => {
          const el = cardElementsRef.current.get(title);
          if (state.isDragging) {
            const deltaX = e.clientX - state.lastMouse.x;
            const deltaY = e.clientY - state.lastMouse.y;
            state.mesh.rotation.y += deltaX * 0.022;
            state.mesh.rotation.x += deltaY * 0.022;
            state.wireMesh.rotation.y += deltaX * 0.022;
            state.wireMesh.rotation.x += deltaY * 0.022;
            state.velocity = { x: deltaY * 0.004, y: deltaX * 0.004 };
            state.lastMouse = { x: e.clientX, y: e.clientY };
          } else if (state.isHovered && el) {
            const rect = el.getBoundingClientRect();
            const normX = (e.clientX - rect.left) / rect.width - 0.5;
            const normY = (e.clientY - rect.top) / rect.height - 0.5;
            state.targetTilt = { x: normY * 0.4, y: normX * 0.5 };
          }
        });
      };

      const handleWindowMouseUp = () => {
        cardStatesRef.current.forEach((state) => {
          state.isDragging = false;
        });
      };

      const handleWindowTouchMove = (e: TouchEvent) => {
        if (e.touches.length === 1) {
          const touch = e.touches[0];
          cardStatesRef.current.forEach((state) => {
            if (state.isDragging) {
              const deltaX = touch.clientX - state.lastMouse.x;
              const deltaY = touch.clientY - state.lastMouse.y;
              state.mesh.rotation.y += deltaX * 0.022;
              state.mesh.rotation.x += deltaY * 0.022;
              state.wireMesh.rotation.y += deltaX * 0.022;
              state.wireMesh.rotation.x += deltaY * 0.022;
              state.velocity = { x: deltaY * 0.004, y: deltaX * 0.004 };
              state.lastMouse = { x: touch.clientX, y: touch.clientY };
            }
          });
        }
      };

      const handleWindowTouchEnd = () => {
        cardStatesRef.current.forEach((state) => {
          state.isDragging = false;
        });
      };

      window.addEventListener("mousemove", handleWindowMouseMove);
      window.addEventListener("mouseup", handleWindowMouseUp);
      window.addEventListener("touchmove", handleWindowTouchMove, { passive: true });
      window.addEventListener("touchend", handleWindowTouchEnd);

      // 2. Shared Perspective Camera
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      camera.position.z = 7.8;

      // 3. Setup individual Scenes for EVERY skill in the list
      const cardStates = new Map<string, CardState>();

      skills.forEach((skill, index) => {
        const scene = new THREE.Scene();

        // Icosahedron & Wireframe Geometry
        const geometry = new THREE.IcosahedronGeometry(2.15, 1);
        const wireGeometry = new THREE.IcosahedronGeometry(2.18, 1);
        geometriesToDispose.push(geometry, wireGeometry);

        const mainColor = new THREE.Color(skill.colorHex);
        const highlightColor = new THREE.Color(skill.accentColor);

        const material = new THREE.MeshStandardMaterial({
          color: mainColor,
          flatShading: true,
          roughness: 0.2,
          metalness: 0.25,
          emissive: mainColor.clone().multiplyScalar(0.18),
        });
        const wireMaterial = new THREE.MeshBasicMaterial({
          color: highlightColor,
          wireframe: true,
          transparent: true,
          opacity: 0.35,
        });
        materialsToDispose.push(material, wireMaterial);

        const mesh = new THREE.Mesh(geometry, material);
        const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
        scene.add(mesh);
        scene.add(wireMesh);

        // Center Icon Canvas Texture
        const iconCanvas = document.createElement("canvas");
        iconCanvas.width = 512;
        iconCanvas.height = 512;
        const ctx = iconCanvas.getContext("2d");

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

          ctx.strokeStyle = skill.accentColor;
          ctx.lineWidth = 10;
          ctx.shadowColor = skill.accentColor;
          ctx.shadowBlur = 18;
          ctx.stroke();
        };

        drawBasePlate();

        const texture = new THREE.CanvasTexture(iconCanvas);
        texture.minFilter = THREE.LinearFilter;
        texture.magFilter = THREE.LinearFilter;
        texturesToDispose.push(texture);

        const spriteMat = new THREE.SpriteMaterial({
          map: texture,
          transparent: true,
          opacity: 0.99,
          depthTest: false,
        });
        materialsToDispose.push(spriteMat);

        const sprite = new THREE.Sprite(spriteMat);
        sprite.scale.set(2.45, 2.45, 1);
        scene.add(sprite);

        // Load Icon safely
        const iconPath = skill.icon.replace(":", "/");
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
            ctx.fillText(skill.title.slice(0, 2).toUpperCase(), 256, 260);
            texture.needsUpdate = true;
          }
        };
        img.src = iconUrl;

        // Lights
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

        cardStates.set(skill.title, {
          scene,
          mesh,
          wireMesh,
          sprite,
          velocity: { x: 0.006, y: 0.009 },
          targetTilt: { x: 0, y: 0 },
          isHovered: false,
          isDragging: false,
          lastMouse: { x: 0, y: 0 },
          delayOffset: index * 0.1,
        });
      });

      cardStatesRef.current = cardStates;

      // 4. Update Canvas Dimensions
      const updateCanvasSize = () => {
        if (!container || !renderer) return;
        const width = container.clientWidth;
        const height = container.clientHeight;
        if (width > 0 && height > 0 && (canvas.width !== width || canvas.height !== height)) {
          renderer.setSize(width, height, false);
        }
      };

      updateCanvasSize();
      window.addEventListener("resize", updateCanvasSize);

      // 5. Unified Animation & Scissor Render Loop (Native performance.now Timer)
      const startTime = performance.now();

      const animate = () => {
        animationId = requestAnimationFrame(animate);
        if (!renderer || !container) return;

        updateCanvasSize();

        const canvasRect = canvas.getBoundingClientRect();
        const elapsed = (performance.now() - startTime) / 1000;

        // Clear entire canvas once per frame
        renderer.setViewport(0, 0, canvas.width, canvas.height);
        renderer.setScissor(0, 0, canvas.width, canvas.height);
        renderer.clear();

        cardStates.forEach((state, title) => {
          const el = cardElementsRef.current.get(title);
          if (!el) return;

          const rect = el.getBoundingClientRect();

          // Check visibility within window and container
          if (
            rect.bottom < 0 ||
            rect.top > window.innerHeight ||
            rect.right < 0 ||
            rect.left > window.innerWidth
          ) {
            return;
          }

          const width = rect.width;
          const height = rect.height;
          const left = rect.left - canvasRect.left;
          const bottom = canvasRect.bottom - rect.bottom;

          if (width <= 0 || height <= 0) return;

          // Set Scissor Box to exact card placeholder position
          camera.aspect = width / height;
          camera.updateProjectionMatrix();

          renderer.setViewport(left, bottom, width, height);
          renderer.setScissor(left, bottom, width, height);

          // Physics & Rotation
          const t = elapsed + state.delayOffset;
          const floatY = Math.sin(t * 2.2) * 0.16;
          const floatX = Math.cos(t * 1.5) * 0.08;
          const wobbleZ = Math.sin(t * 1.8) * 0.06;

          state.mesh.position.set(floatX, floatY, 0);
          state.mesh.rotation.z = wobbleZ;
          state.wireMesh.position.set(floatX, floatY, 0);
          state.wireMesh.rotation.z = wobbleZ;
          state.sprite.position.set(floatX, floatY, 0);

          if (!state.isDragging) {
            const speedMultiplier = state.isHovered ? 2.2 : 1.0;
            state.mesh.rotation.y += (0.013 + state.velocity.y) * speedMultiplier;
            state.mesh.rotation.x += (0.008 + state.velocity.x) * speedMultiplier;

            if (state.isHovered) {
              state.mesh.rotation.x += (state.targetTilt.x - state.mesh.rotation.x) * 0.05;
            }

            state.wireMesh.rotation.y = state.mesh.rotation.y;
            state.wireMesh.rotation.x = state.mesh.rotation.x;

            state.velocity.x *= 0.94;
            state.velocity.y *= 0.94;
          }

          renderer.render(state.scene, camera);
        });
      };

      animate();

      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener("resize", updateCanvasSize);
        window.removeEventListener("mousemove", handleWindowMouseMove);
        window.removeEventListener("mouseup", handleWindowMouseUp);
        window.removeEventListener("touchmove", handleWindowTouchMove);
        window.removeEventListener("touchend", handleWindowTouchEnd);
        canvas.removeEventListener("webglcontextlost", handleContextLost);

        geometriesToDispose.forEach((g) => g.dispose());
        materialsToDispose.forEach((m) => m.dispose());
        texturesToDispose.forEach((t) => t.dispose());

        if (renderer) {
          renderer.dispose();
        }
      };
    } catch (err) {
      console.warn("Unified Skills 3D WebGL initialization fallback:", err);
      setWebglSupported(false);
    }
  }, [skills]);

  return {
    containerRef,
    canvasRef,
    registerCard,
    webglSupported,
  };
}

// Reusable Fallback 2.5D Animated Badge
export function Skill2DFallback({ skill }: { skill: SkillItem }) {
  return (
    <div className="relative flex h-32 w-32 xs:h-36 xs:w-36 sm:h-40 sm:w-40 items-center justify-center select-none">
      <div
        className="absolute inset-2 rounded-full blur-xl opacity-40 transition-opacity duration-300 group-hover:opacity-70"
        style={{ backgroundColor: skill.colorHex }}
      />
      <div
        className="absolute h-28 w-28 xs:h-32 xs:w-32 rounded-full border border-dashed animate-[spin_12s_linear_infinite]"
        style={{ borderColor: skill.accentColor }}
      />
      <div
        className="relative flex h-24 w-24 xs:h-28 xs:w-28 items-center justify-center rounded-full border-2 bg-gradient-to-b from-slate-900/90 to-slate-950/95 shadow-xl backdrop-blur-md transition-transform duration-300 hover:scale-105"
        style={{ borderColor: skill.accentColor }}
      >
        <Icon icon={skill.icon} className="text-3xl xs:text-4xl transition-transform group-hover:scale-110" />
      </div>
    </div>
  );
}
