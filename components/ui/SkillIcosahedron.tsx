"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";

interface SkillIcosahedronProps {
  title: string;
  iconName: string;
  colorHex: string;
  accentColor?: string;
  delayOffset?: number;
}

export default function SkillIcosahedron({
  title,
  iconName,
  colorHex = "#6366f1",
  accentColor = "#22d3ee",
  delayOffset = 0,
}: SkillIcosahedronProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const isHoveredRef = useRef(false);
  const isDraggingRef = useRef(false);
  const mousePosRef = useRef({ x: 0, y: 0 });
  const targetRotationRef = useRef({ x: 0, y: 0 });
  const velocityRef = useRef({ x: 0.006, y: 0.009 });

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let width = container.clientWidth || 140;
    let height = container.clientHeight || 140;

    // 1. Scene & Perspective Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 7.8;

    // 2. High-Performance WebGL Renderer
    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.appendChild(renderer.domElement);

    // Dynamic resize handler for mobile rotation and responsive breakpoints
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const newWidth = entry.contentRect.width;
        const newHeight = entry.contentRect.height;
        if (newWidth > 0 && newHeight > 0) {
          camera.aspect = newWidth / newHeight;
          camera.updateProjectionMatrix();
          renderer.setSize(newWidth, newHeight);
        }
      }
    });
    resizeObserver.observe(container);

    // 3. Icosahedron Geometry Mesh
    const geometry = new THREE.IcosahedronGeometry(2.15, 1);
    const wireGeometry = new THREE.IcosahedronGeometry(2.18, 1);

    const mainColor = new THREE.Color(colorHex);
    const highlightColor = new THREE.Color(accentColor);

    const material = new THREE.MeshStandardMaterial({
      color: mainColor,
      flatShading: true,
      roughness: 0.2,
      metalness: 0.25,
      emissive: mainColor.clone().multiplyScalar(0.18),
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // Glowing outer cyber wireframe
    const wireMaterial = new THREE.MeshBasicMaterial({
      color: highlightColor,
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const wireMesh = new THREE.Mesh(wireGeometry, wireMaterial);
    scene.add(wireMesh);

    // 4. Ultra-Crisp Official Logo Canvas Sprite
    const canvas = document.createElement("canvas");
    canvas.width = 512;
    canvas.height = 512;
    const ctx = canvas.getContext("2d");

    // Default frosted circular plate
    if (ctx) {
      ctx.clearRect(0, 0, 512, 512);

      // Gradient plate background
      const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 200);
      grad.addColorStop(0, "rgba(15, 23, 42, 0.96)");
      grad.addColorStop(1, "rgba(7, 11, 22, 0.92)");

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(256, 256, 185, 0, Math.PI * 2);
      ctx.fill();

      // Glowing rim
      ctx.strokeStyle = accentColor;
      ctx.lineWidth = 10;
      ctx.shadowColor = accentColor;
      ctx.shadowBlur = 18;
      ctx.stroke();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    const spriteMat = new THREE.SpriteMaterial({
      map: texture,
      transparent: true,
      opacity: 0.99,
      depthTest: false,
    });
    const sprite = new THREE.Sprite(spriteMat);
    sprite.scale.set(2.45, 2.45, 1);
    scene.add(sprite);

    // Load and render official SVG icon onto the 3D ball
    const iconPath = iconName.replace(":", "/");
    const iconUrl = `https://api.iconify.design/${iconPath}.svg`;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (ctx) {
        ctx.clearRect(0, 0, 512, 512);

        // Circular frosted dark plate
        const grad = ctx.createRadialGradient(256, 256, 40, 256, 256, 200);
        grad.addColorStop(0, "rgba(15, 23, 42, 0.96)");
        grad.addColorStop(1, "rgba(7, 11, 22, 0.92)");

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(256, 256, 185, 0, Math.PI * 2);
        ctx.fill();

        // Glowing outer stroke
        ctx.strokeStyle = accentColor;
        ctx.lineWidth = 10;
        ctx.shadowColor = accentColor;
        ctx.shadowBlur = 20;
        ctx.stroke();

        // Reset shadow for crisp icon draw
        ctx.shadowBlur = 0;

        // Draw official logo centered with padding
        ctx.drawImage(img, 96, 96, 320, 320);
        texture.needsUpdate = true;
      }
    };
    img.src = iconUrl;

    // 5. Studio Multi-Point Lighting for 3D Polyhedral Facet Shimmer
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

    // 6. Interactive Mouse Hover & Drag Handlers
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

        velocityRef.current = {
          x: deltaY * 0.004,
          y: deltaX * 0.004,
        };

        mousePosRef.current = { x: e.clientX, y: e.clientY };
      } else if (isHoveredRef.current && container) {
        // Tilt ball towards mouse
        const rect = container.getBoundingClientRect();
        const normX = (e.clientX - rect.left) / rect.width - 0.5;
        const normY = (e.clientY - rect.top) / rect.height - 0.5;
        targetRotationRef.current = {
          x: normY * 0.4,
          y: normX * 0.5,
        };
      }
    };

    const handleMouseUp = () => {
      isDraggingRef.current = false;
    };

    // Mobile touch interaction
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

        velocityRef.current = {
          x: deltaY * 0.004,
          y: deltaX * 0.004,
        };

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

    // 7. Animation Loop with Dynamic Floating & Wobble Physics
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime() + delayOffset;

      // Dynamic floating wave and subtle wobble
      const floatY = Math.sin(elapsed * 2.2) * 0.16;
      const floatX = Math.cos(elapsed * 1.5) * 0.08;
      const wobbleZ = Math.sin(elapsed * 1.8) * 0.06;

      mesh.position.set(floatX, floatY, 0);
      mesh.rotation.z = wobbleZ;

      wireMesh.position.set(floatX, floatY, 0);
      wireMesh.rotation.z = wobbleZ;

      sprite.position.set(floatX, floatY, 0);

      // Auto-rotation and velocity damping
      if (!isDraggingRef.current) {
        const speedMultiplier = isHoveredRef.current ? 2.2 : 1.0;
        mesh.rotation.y += (0.013 + velocityRef.current.y) * speedMultiplier;
        mesh.rotation.x += (0.008 + velocityRef.current.x) * speedMultiplier;

        // Smoothly interpolate towards mouse target tilt on hover
        if (isHoveredRef.current) {
          mesh.rotation.x += (targetRotationRef.current.x - mesh.rotation.x) * 0.05;
        }

        wireMesh.rotation.y = mesh.rotation.y;
        wireMesh.rotation.x = mesh.rotation.x;

        velocityRef.current.x *= 0.94;
        velocityRef.current.y *= 0.94;
      }

      renderer.render(scene, camera);
    };

    animate();

    // 8. Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      dom.removeEventListener("mouseenter", handleMouseEnter);
      dom.removeEventListener("mouseleave", handleMouseLeave);
      dom.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      dom.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);

      resizeObserver.disconnect();
      geometry.dispose();
      wireGeometry.dispose();
      material.dispose();
      wireMaterial.dispose();
      texture.dispose();
      spriteMat.dispose();
      renderer.dispose();

      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [title, iconName, colorHex, accentColor, delayOffset]);

  return (
    <div
      ref={mountRef}
      className="relative flex h-32 w-32 xs:h-36 xs:w-36 sm:h-40 sm:w-40 cursor-grab items-center justify-center active:cursor-grabbing select-none"
    />
  );
}
