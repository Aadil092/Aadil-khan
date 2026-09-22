"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

/* =========================================================
   TYPES
========================================================= */

export interface SkillNode {
  name: string;
  type: "language" | "framework" | "database" | "tool";
  color: string;
  badgeBg: string;
  borderColor: string;
}

/* =========================================================
   SKILLS DATA
========================================================= */

const SKILLS: SkillNode[] = [
  // -------------------------
  // Languages
  // -------------------------
  {
    name: "JavaScript",
    type: "language",
    color: "#facc15",
    badgeBg: "rgba(250, 204, 21, 0.15)",
    borderColor: "#facc15",
  },
  {
    name: "TypeScript",
    type: "language",
    color: "#60a5fa",
    badgeBg: "rgba(96, 165, 250, 0.15)",
    borderColor: "#60a5fa",
  },
  {
    name: "Python",
    type: "language",
    color: "#38bdf8",
    badgeBg: "rgba(56, 189, 248, 0.15)",
    borderColor: "#38bdf8",
  },
  {
    name: "C++",
    type: "language",
    color: "#818cf8",
    badgeBg: "rgba(129, 140, 248, 0.15)",
    borderColor: "#818cf8",
  },
  {
    name: "HTML5",
    type: "language",
    color: "#f97316",
    badgeBg: "rgba(249, 115, 22, 0.15)",
    borderColor: "#f97316",
  },
  {
    name: "CSS3",
    type: "language",
    color: "#38bdf8",
    badgeBg: "rgba(56, 189, 248, 0.15)",
    borderColor: "#38bdf8",
  },
  {
    name: "SQL",
    type: "language",
    color: "#c084fc",
    badgeBg: "rgba(192, 132, 252, 0.15)",
    borderColor: "#c084fc",
  },

  // -------------------------
  // Frameworks
  // -------------------------
  {
    name: "React.js",
    type: "framework",
    color: "#22d3ee",
    badgeBg: "rgba(34, 211, 238, 0.15)",
    borderColor: "#22d3ee",
  },
  {
    name: "Next.js",
    type: "framework",
    color: "#ffffff",
    badgeBg: "rgba(255, 255, 255, 0.15)",
    borderColor: "#e2e8f0",
  },
  {
    name: "Node.js",
    type: "framework",
    color: "#4ade80",
    badgeBg: "rgba(74, 222, 128, 0.15)",
    borderColor: "#4ade80",
  },
  {
    name: "Express.js",
    type: "framework",
    color: "#cbd5e1",
    badgeBg: "rgba(203, 213, 225, 0.15)",
    borderColor: "#94a3b8",
  },
  {
    name: "Tailwind CSS",
    type: "framework",
    color: "#06b6d4",
    badgeBg: "rgba(6, 182, 212, 0.15)",
    borderColor: "#06b6d4",
  },

  // -------------------------
  // Databases
  // -------------------------
  {
    name: "MongoDB",
    type: "database",
    color: "#34d399",
    badgeBg: "rgba(52, 211, 153, 0.15)",
    borderColor: "#34d399",
  },
  {
    name: "PostgreSQL",
    type: "database",
    color: "#818cf8",
    badgeBg: "rgba(129, 140, 248, 0.15)",
    borderColor: "#818cf8",
  },
  {
    name: "Prisma ORM",
    type: "database",
    color: "#a78bfa",
    badgeBg: "rgba(167, 139, 250, 0.15)",
    borderColor: "#a78bfa",
  },

  // -------------------------
  // Tools
  // -------------------------
  {
    name: "Git & GitHub",
    type: "tool",
    color: "#f43f5e",
    badgeBg: "rgba(244, 63, 94, 0.15)",
    borderColor: "#f43f5e",
  },
  {
    name: "REST APIs",
    type: "tool",
    color: "#ec4899",
    badgeBg: "rgba(236, 72, 153, 0.15)",
    borderColor: "#ec4899",
  },
  {
    name: "Three.js",
    type: "tool",
    color: "#e879f9",
    badgeBg: "rgba(232, 121, 249, 0.15)",
    borderColor: "#e879f9",
  },
  {
    name: "Docker",
    type: "tool",
    color: "#38bdf8",
    badgeBg: "rgba(56, 189, 248, 0.15)",
    borderColor: "#38bdf8",
  },
];

/* =========================================================
   TYPES FOR INTERNAL THREE.JS OBJECTS
========================================================= */

interface SpriteItem {
  sprite: THREE.Sprite;
  skill: SkillNode;
}

/* =========================================================
   WEBGL CHECK
========================================================= */

function checkWebGLSupport(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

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

/* =========================================================
   FILTER MATCHING
========================================================= */

function matchesFilter(
  filter: string,
  skill: SkillNode
): boolean {
  switch (filter) {
    case "All":
      return true;

    case "Languages":
      return skill.type === "language";

    case "Frontend":
      return (
        skill.name === "JavaScript" ||
        skill.name === "TypeScript" ||
        skill.name === "HTML5" ||
        skill.name === "CSS3" ||
        skill.name === "React.js" ||
        skill.name === "Next.js" ||
        skill.name === "Tailwind CSS"
      );

    case "Backend":
      return (
        skill.name === "Node.js" ||
        skill.name === "Express.js" ||
        skill.name === "MongoDB" ||
        skill.name === "PostgreSQL" ||
        skill.name === "Prisma ORM" ||
        skill.name === "REST APIs"
      );

    case "Databases & Tools":
    case "Tools":
      return (
        skill.type === "database" ||
        skill.type === "tool"
      );

    default:
      return true;
  }
}

/* =========================================================
   MAIN COMPONENT
========================================================= */

export default function Skills3DCanvas({
  activeFilter = "All",
}: {
  activeFilter?: string;
}) {
  /* -------------------------------------------------------
     DOM
  ------------------------------------------------------- */

  const mountRef = useRef<HTMLDivElement>(null);

  /* -------------------------------------------------------
     Filter ref
     
     IMPORTANT:
     Filter changes should NOT recreate Three.js.
  ------------------------------------------------------- */

  const filterRef = useRef(activeFilter);

  useEffect(() => {
    filterRef.current = activeFilter;
  }, [activeFilter]);

  /* -------------------------------------------------------
     Error state
  ------------------------------------------------------- */

  const [webglError, setWebglError] =
    useState(false);

  /* -------------------------------------------------------
     Interaction refs
  ------------------------------------------------------- */

  const isDraggingRef =
    useRef(false);

  const previousMousePositionRef =
    useRef({
      x: 0,
      y: 0,
    });

  const rotationVelocityRef =
    useRef({
      x: 0,
      y: 0,
    });

  /* =======================================================
     THREE.JS INITIALIZATION

     IMPORTANT:
     Empty dependency array.
     Three.js is created only once.
  ======================================================= */

  useEffect(() => {
    if (!checkWebGLSupport()) {
      setWebglError(true);
      return;
    }

    const container = mountRef.current;

    if (!container) {
      return;
    }

    let renderer: THREE.WebGLRenderer | null =
      null;

    let animationId = 0;

    let resizeObserver: ResizeObserver | null =
      null;

    let contextLost = false;

    /* -------------------------------------------------------
       Scene
    ------------------------------------------------------- */

    const scene = new THREE.Scene();

    /* -------------------------------------------------------
       Camera
    ------------------------------------------------------- */

    const camera =
      new THREE.PerspectiveCamera(
        45,
        1,
        0.1,
        1000
      );

    camera.position.set(
      0,
      0,
      25
    );

    /* -------------------------------------------------------
       Main Ball Group
    ------------------------------------------------------- */

    const ballGroup =
      new THREE.Group();

    scene.add(ballGroup);

    /* -------------------------------------------------------
       Resource tracking
    ------------------------------------------------------- */

    const geometries: THREE.BufferGeometry[] =
      [];

    const materials: THREE.Material[] =
      [];

    const textures: THREE.Texture[] =
      [];

    const spriteItems: SpriteItem[] =
      [];

    try {
      /* =====================================================
         RENDERER
      ===================================================== */

      renderer =
        new THREE.WebGLRenderer({
          antialias: true,
          alpha: true,
          powerPreference:
            "high-performance",
          preserveDrawingBuffer: false,
        });

      renderer.setPixelRatio(
        Math.min(
          window.devicePixelRatio || 1,
          1.75
        )
      );

      renderer.setClearColor(
        0x000000,
        0
      );

      renderer.outputColorSpace =
        THREE.SRGBColorSpace;

      renderer.domElement.style.display =
        "block";

      renderer.domElement.style.width =
        "100%";

      renderer.domElement.style.height =
        "100%";

      renderer.domElement.style.touchAction =
        "none";

      container.appendChild(
        renderer.domElement
      );

      /* =====================================================
         RESIZE FUNCTION
      ===================================================== */

      const resizeRenderer = () => {
        if (!renderer || !container) {
          return;
        }

        const width = Math.max(
          container.clientWidth,
          1
        );

        const height = Math.max(
          container.clientHeight,
          1
        );

        camera.aspect =
          width / height;

        camera.updateProjectionMatrix();

        renderer.setSize(
          width,
          height,
          false
        );
      };

      /* Initial resize */

      resizeRenderer();

      /*
       * ResizeObserver handles:
       *
       * - responsive layout
       * - browser resize
       * - parent width changes
       * - section becoming visible
       */

      resizeObserver =
        new ResizeObserver(() => {
          resizeRenderer();
        });

      resizeObserver.observe(
        container
      );

      /* =====================================================
         BALL CONFIG
      ===================================================== */

      const ballRadius = 7.2;

      const particleCount = 520;

      const positions =
        new Float32Array(
          particleCount * 3
        );

      const colors =
        new Float32Array(
          particleCount * 3
        );

      /* =====================================================
         BALL COLORS
      ===================================================== */

      const color1 =
        new THREE.Color(
          "#06b6d4"
        );

      const color2 =
        new THREE.Color(
          "#6366f1"
        );

      const color3 =
        new THREE.Color(
          "#a855f7"
        );

      const goldenAngle =
        Math.PI *
        (3 - Math.sqrt(5));

      /* =====================================================
         CREATE PARTICLES
      ===================================================== */

      for (
        let i = 0;
        i < particleCount;
        i++
      ) {
        const y =
          1 -
          (i /
            (particleCount - 1)) *
          2;

        const radiusAtY =
          Math.sqrt(
            Math.max(
              0,
              1 - y * y
            )
          );

        const theta =
          goldenAngle * i;

        const x =
          Math.cos(theta) *
          radiusAtY *
          ballRadius;

        const z =
          Math.sin(theta) *
          radiusAtY *
          ballRadius;

        const py =
          y * ballRadius;

        positions[i * 3] = x;

        positions[i * 3 + 1] =
          py;

        positions[i * 3 + 2] =
          z;

        const mixed =
          color1
            .clone()
            .lerp(
              i % 2 === 0
                ? color2
                : color3,
              0.3 +
              Math.random() * 0.65
            );

        colors[i * 3] =
          mixed.r;

        colors[i * 3 + 1] =
          mixed.g;

        colors[i * 3 + 2] =
          mixed.b;
      }

      /* =====================================================
         PARTICLE GEOMETRY
      ===================================================== */

      const sphereGeometry =
        new THREE.BufferGeometry();

      sphereGeometry.setAttribute(
        "position",
        new THREE.BufferAttribute(
          positions,
          3
        )
      );

      sphereGeometry.setAttribute(
        "color",
        new THREE.BufferAttribute(
          colors,
          3
        )
      );

      geometries.push(
        sphereGeometry
      );

      /* =====================================================
         PARTICLE MATERIAL
      ===================================================== */

      const sphereMaterial =
        new THREE.PointsMaterial({
          size: 0.21,
          vertexColors: true,
          transparent: true,
          opacity: 0.9,
          depthWrite: false,
          blending:
            THREE.AdditiveBlending,
          sizeAttenuation: true,
        });

      materials.push(
        sphereMaterial
      );

      /* =====================================================
         PARTICLE BALL
      ===================================================== */

      const particleBall =
        new THREE.Points(
          sphereGeometry,
          sphereMaterial
        );

      ballGroup.add(
        particleBall
      );

      /* =====================================================
         CONNECTING LINES
      ===================================================== */

      const linePositions: number[] =
        [];

      for (
        let i = 0;
        i < particleCount;
        i += 2
      ) {
        for (
          let j = i + 1;
          j <
          Math.min(
            i + 14,
            particleCount
          );
          j++
        ) {
          const x1 =
            positions[i * 3];

          const y1 =
            positions[i * 3 + 1];

          const z1 =
            positions[i * 3 + 2];

          const x2 =
            positions[j * 3];

          const y2 =
            positions[j * 3 + 1];

          const z2 =
            positions[j * 3 + 2];

          const dx =
            x1 - x2;

          const dy =
            y1 - y2;

          const dz =
            z1 - z2;

          const distance =
            Math.sqrt(
              dx * dx +
              dy * dy +
              dz * dz
            );

          if (
            distance < 2.9
          ) {
            linePositions.push(
              x1,
              y1,
              z1,
              x2,
              y2,
              z2
            );
          }
        }
      }

      const lineGeometry =
        new THREE.BufferGeometry();

      lineGeometry.setAttribute(
        "position",
        new THREE.Float32BufferAttribute(
          linePositions,
          3
        )
      );

      geometries.push(
        lineGeometry
      );

      const lineMaterial =
        new THREE.LineBasicMaterial({
          color: 0x38bdf8,
          transparent: true,
          opacity: 0.23,
          depthWrite: false,
          blending:
            THREE.AdditiveBlending,
        });

      materials.push(
        lineMaterial
      );

      const lineMesh =
        new THREE.LineSegments(
          lineGeometry,
          lineMaterial
        );

      ballGroup.add(
        lineMesh
      );

      /* =====================================================
         ORBIT RING FUNCTION
      ===================================================== */

      const createOrbitRing = (
        radius: number,
        color: number,
        rotationX: number,
        rotationY: number
      ) => {
        const geometry =
          new THREE.TorusGeometry(
            radius,
            0.035,
            8,
            100
          );

        const material =
          new THREE.MeshBasicMaterial({
            color,
            transparent: true,
            opacity: 0.6,
            side: THREE.DoubleSide,
            depthWrite: false,
            blending:
              THREE.AdditiveBlending,
          });

        geometries.push(
          geometry
        );

        materials.push(
          material
        );

        const ring =
          new THREE.Mesh(
            geometry,
            material
          );

        ring.rotation.x =
          rotationX;

        ring.rotation.y =
          rotationY;

        return ring;
      };

      /* =====================================================
         ORBIT RINGS
      ===================================================== */

      const ringA =
        createOrbitRing(
          8.4,
          0x06b6d4,
          Math.PI / 3,
          0
        );

      const ringB =
        createOrbitRing(
          8.8,
          0xa855f7,
          -Math.PI / 3.5,
          Math.PI / 5
        );

      ballGroup.add(
        ringA,
        ringB
      );

      /* =====================================================
         LABEL GROUP
      ===================================================== */

      const labelsGroup =
        new THREE.Group();

      ballGroup.add(
        labelsGroup
      );

      /* =====================================================
         BADGE CANVAS
      ===================================================== */

      const createBadgeCanvas = (
        skill: SkillNode
      ) => {
        const canvas =
          document.createElement(
            "canvas"
          );

        /*
         * High resolution canvas
         * gives sharper labels.
         */

        canvas.width = 512;
        canvas.height = 150;

        const ctx =
          canvas.getContext("2d");

        if (!ctx) {
          return null;
        }

        ctx.clearRect(
          0,
          0,
          canvas.width,
          canvas.height
        );

        const x = 10;
        const y = 10;
        const width = 492;
        const height = 130;
        const radius = 28;

        /* ---------------------------------------------
           Badge background
        --------------------------------------------- */

        ctx.fillStyle =
          "rgba(7, 11, 22, 0.94)";

        ctx.strokeStyle =
          skill.borderColor;

        ctx.lineWidth = 5;

        ctx.beginPath();

        ctx.moveTo(
          x + radius,
          y
        );

        ctx.lineTo(
          x +
          width -
          radius,
          y
        );

        ctx.quadraticCurveTo(
          x + width,
          y,
          x + width,
          y + radius
        );

        ctx.lineTo(
          x + width,
          y +
          height -
          radius
        );

        ctx.quadraticCurveTo(
          x + width,
          y + height,
          x +
          width -
          radius,
          y + height
        );

        ctx.lineTo(
          x + radius,
          y + height
        );

        ctx.quadraticCurveTo(
          x,
          y + height,
          x,
          y +
          height -
          radius
        );

        ctx.lineTo(
          x,
          y + radius
        );

        ctx.quadraticCurveTo(
          x,
          y,
          x + radius,
          y
        );

        ctx.closePath();

        ctx.fill();
        ctx.stroke();

        /* ---------------------------------------------
           Skill dot
        --------------------------------------------- */

        ctx.fillStyle =
          skill.color;

        ctx.beginPath();

        ctx.arc(
          55,
          75,
          12,
          0,
          Math.PI * 2
        );

        ctx.fill();

        /* ---------------------------------------------
           Skill name
        --------------------------------------------- */

        ctx.fillStyle =
          "#ffffff";

        ctx.font =
          "700 38px Arial, sans-serif";

        ctx.textAlign =
          "left";

        ctx.textBaseline =
          "middle";

        ctx.fillText(
          skill.name,
          85,
          75
        );

        return canvas;
      };

      /* =====================================================
         CREATE SKILL SPRITES
      ===================================================== */

      const skillCount =
        SKILLS.length;

      SKILLS.forEach(
        (skill, index) => {
          const y =
            1 -
            (index /
              Math.max(
                skillCount - 1,
                1
              )) *
            2;

          const radiusAtY =
            Math.sqrt(
              Math.max(
                0,
                1 - y * y
              )
            );

          const theta =
            goldenAngle *
            index *
            2.35;

          const radius =
            ballRadius +
            0.45;

          const x =
            Math.cos(theta) *
            radiusAtY *
            radius;

          const z =
            Math.sin(theta) *
            radiusAtY *
            radius;

          const py =
            y * radius;

          const canvas =
            createBadgeCanvas(
              skill
            );

          if (!canvas) {
            return;
          }

          /* ---------------------------------------------
             Texture
          --------------------------------------------- */

          const texture =
            new THREE.CanvasTexture(
              canvas
            );

          texture.minFilter =
            THREE.LinearFilter;

          texture.magFilter =
            THREE.LinearFilter;

          texture.colorSpace =
            THREE.SRGBColorSpace;

          textures.push(
            texture
          );

          /* ---------------------------------------------
             Sprite material
          --------------------------------------------- */

          const material =
            new THREE.SpriteMaterial({
              map: texture,
              transparent: true,
              opacity: 0.98,
              depthWrite: false,
              depthTest: true,
            });

          materials.push(
            material
          );

          /* ---------------------------------------------
             Sprite
          --------------------------------------------- */

          const sprite =
            new THREE.Sprite(
              material
            );

          sprite.position.set(
            x,
            py,
            z
          );

          sprite.scale.set(
            3.8,
            1.12,
            1
          );

          labelsGroup.add(
            sprite
          );

          spriteItems.push({
            sprite,
            skill,
          });
        }
      );

      /* =====================================================
         LIGHT
      ===================================================== */

      const ambientLight =
        new THREE.AmbientLight(
          0xffffff,
          1
        );

      scene.add(
        ambientLight
      );

      /* =====================================================
         MOUSE DOWN
      ===================================================== */

      const handleMouseDown = (
        event: MouseEvent
      ) => {
        isDraggingRef.current =
          true;

        previousMousePositionRef.current =
        {
          x: event.clientX,
          y: event.clientY,
        };
      };

      /* =====================================================
         MOUSE MOVE
      ===================================================== */

      const handleMouseMove = (
        event: MouseEvent
      ) => {
        if (
          !isDraggingRef.current
        ) {
          return;
        }

        const deltaX =
          event.clientX -
          previousMousePositionRef
            .current.x;

        const deltaY =
          event.clientY -
          previousMousePositionRef
            .current.y;

        ballGroup.rotation.y +=
          deltaX * 0.005;

        ballGroup.rotation.x +=
          deltaY * 0.005;

        rotationVelocityRef.current =
        {
          x: deltaY * 0.0006,
          y: deltaX * 0.0006,
        };

        previousMousePositionRef.current =
        {
          x: event.clientX,
          y: event.clientY,
        };
      };

      /* =====================================================
         MOUSE UP
      ===================================================== */

      const handleMouseUp = () => {
        isDraggingRef.current =
          false;
      };

      /* =====================================================
         TOUCH START
      ===================================================== */

      const handleTouchStart = (
        event: TouchEvent
      ) => {
        if (
          event.touches.length !==
          1
        ) {
          return;
        }

        isDraggingRef.current =
          true;

        previousMousePositionRef.current =
        {
          x:
            event.touches[0]
              .clientX,
          y:
            event.touches[0]
              .clientY,
        };
      };

      /* =====================================================
         TOUCH MOVE
      ===================================================== */

      const handleTouchMove = (
        event: TouchEvent
      ) => {
        if (
          !isDraggingRef.current ||
          event.touches.length !==
          1
        ) {
          return;
        }

        const deltaX =
          event.touches[0].clientX -
          previousMousePositionRef
            .current.x;

        const deltaY =
          event.touches[0].clientY -
          previousMousePositionRef
            .current.y;

        ballGroup.rotation.y +=
          deltaX * 0.006;

        ballGroup.rotation.x +=
          deltaY * 0.006;

        rotationVelocityRef.current =
        {
          x: deltaY * 0.0006,
          y: deltaX * 0.0006,
        };

        previousMousePositionRef.current =
        {
          x:
            event.touches[0]
              .clientX,
          y:
            event.touches[0]
              .clientY,
        };
      };

      /* =====================================================
         TOUCH END
      ===================================================== */

      const handleTouchEnd = () => {
        isDraggingRef.current =
          false;
      };

      /* =====================================================
         WEBGL CONTEXT LOST
      ===================================================== */

      const handleContextLost = (
        event: Event
      ) => {
        event.preventDefault();

        contextLost = true;

        cancelAnimationFrame(
          animationId
        );

        console.warn(
          "WebGL context lost."
        );
      };

      /* =====================================================
         WEBGL CONTEXT RESTORED
      ===================================================== */

      const handleContextRestored =
        () => {
          contextLost = false;

          resizeRenderer();

          console.info(
            "WebGL context restored."
          );

          animate();
        };

      /* =====================================================
         EVENT LISTENERS
      ===================================================== */

      const dom =
        renderer.domElement;

      dom.addEventListener(
        "mousedown",
        handleMouseDown
      );

      window.addEventListener(
        "mousemove",
        handleMouseMove
      );

      window.addEventListener(
        "mouseup",
        handleMouseUp
      );

      dom.addEventListener(
        "touchstart",
        handleTouchStart,
        {
          passive: true,
        }
      );

      dom.addEventListener(
        "touchmove",
        handleTouchMove,
        {
          passive: true,
        }
      );

      dom.addEventListener(
        "touchend",
        handleTouchEnd
      );

      dom.addEventListener(
        "webglcontextlost",
        handleContextLost,
        false
      );

      dom.addEventListener(
        "webglcontextrestored",
        handleContextRestored,
        false
      );

      /* =====================================================
         ANIMATION TIMER (Replaces deprecated THREE.Clock)
      ===================================================== */

      const startTime = performance.now();

      /* =====================================================
         ANIMATION LOOP
      ===================================================== */

      function animate() {
        if (contextLost) {
          return;
        }

        animationId =
          requestAnimationFrame(
            animate
          );

        const elapsed =
          (performance.now() - startTime) / 1000;

        /* -----------------------------------------------
           Automatic rotation
        ----------------------------------------------- */

        if (
          !isDraggingRef.current
        ) {
          ballGroup.rotation.y +=
            0.0018 +
            rotationVelocityRef
              .current.y;

          ballGroup.rotation.x +=
            rotationVelocityRef
              .current.x;

          rotationVelocityRef.current.x *=
            0.94;

          rotationVelocityRef.current.y *=
            0.94;
        }

        /* -----------------------------------------------
           Orbit rotation
        ----------------------------------------------- */

        ringA.rotation.z =
          elapsed * 0.18;

        ringB.rotation.z =
          -elapsed * 0.14;

        /* -----------------------------------------------
           Filter labels
        ----------------------------------------------- */

        spriteItems.forEach(
          ({ sprite, skill }) => {
            const matched =
              matchesFilter(
                filterRef.current,
                skill
              );

            sprite.material.opacity =
              matched
                ? 0.98
                : 0.08;
          }
        );

        /* -----------------------------------------------
           Render
        ----------------------------------------------- */

        if (renderer) {
          renderer.render(
            scene,
            camera
          );
        }
      }

      /* =====================================================
         START AFTER LAYOUT
      ===================================================== */

      requestAnimationFrame(() => {
        resizeRenderer();

        requestAnimationFrame(() => {
          animate();
        });
      });

      /* =====================================================
         CLEANUP
      ===================================================== */

      return () => {
        cancelAnimationFrame(
          animationId
        );

        resizeObserver?.disconnect();

        /* -----------------------------------------------
           Remove events
        ----------------------------------------------- */

        dom.removeEventListener(
          "mousedown",
          handleMouseDown
        );

        dom.removeEventListener(
          "touchstart",
          handleTouchStart
        );

        dom.removeEventListener(
          "touchmove",
          handleTouchMove
        );

        dom.removeEventListener(
          "touchend",
          handleTouchEnd
        );

        dom.removeEventListener(
          "webglcontextlost",
          handleContextLost
        );

        dom.removeEventListener(
          "webglcontextrestored",
          handleContextRestored
        );

        window.removeEventListener(
          "mousemove",
          handleMouseMove
        );

        window.removeEventListener(
          "mouseup",
          handleMouseUp
        );

        /* -----------------------------------------------
           Dispose geometries
        ----------------------------------------------- */

        geometries.forEach(
          (geometry) => {
            geometry.dispose();
          }
        );

        /* -----------------------------------------------
           Dispose materials
        ----------------------------------------------- */

        materials.forEach(
          (material) => {
            material.dispose();
          }
        );

        /* -----------------------------------------------
           Dispose textures
        ----------------------------------------------- */

        textures.forEach(
          (texture) => {
            texture.dispose();
          }
        );

        /* -----------------------------------------------
           Dispose renderer
           
           IMPORTANT:
           Do NOT call forceContextLoss().
        ----------------------------------------------- */

        renderer?.dispose();

        /* -----------------------------------------------
           Remove canvas
        ----------------------------------------------- */

        if (
          renderer?.domElement &&
          container.contains(
            renderer.domElement
          )
        ) {
          container.removeChild(
            renderer.domElement
          );
        }

        renderer = null;
      };
    } catch (error) {
      console.error(
        "Skills3DCanvas initialization error:",
        error
      );

      setWebglError(true);

      resizeObserver?.disconnect();

      renderer?.dispose();

      if (
        renderer?.domElement &&
        container.contains(
          renderer.domElement
        )
      ) {
        container.removeChild(
          renderer.domElement
        );
      }
    }
  }, []);

  /* =========================================================
     WEBGL FALLBACK
  ========================================================= */

  if (webglError) {
    return (
      <div className="relative flex min-h-[480px] w-full items-center justify-center overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-b from-[#090d16] to-[#030712] p-6 shadow-[0_0_50px_rgba(99,102,241,0.08)] sm:min-h-[560px]">
        <div className="flex max-w-3xl flex-wrap justify-center gap-3">
          {SKILLS.map((skill) => (
            <span
              key={skill.name}
              className="inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold text-white shadow-md backdrop-blur-md transition-transform duration-300 hover:scale-105"
              style={{
                borderColor:
                  skill.borderColor,
                backgroundColor:
                  skill.badgeBg,
              }}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor:
                    skill.color,
                }}
              />

              {skill.name}
            </span>
          ))}
        </div>
      </div>
    );
  }

  /* =========================================================
     MAIN UI
  ========================================================= */

  return (
    <div className="relative h-[480px] w-full overflow-hidden rounded-3xl border border-indigo-500/20 bg-gradient-to-b from-[#090d16] via-[#050914] to-[#030712] shadow-[0_0_60px_rgba(99,102,241,0.08)] sm:h-[560px]">
      {/* ===================================================
          Background Glow
      =================================================== */}

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/5 blur-[100px] sm:h-[380px] sm:w-[380px]" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 z-0 h-[220px] w-[220px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-indigo-500/5 blur-[90px] sm:h-[300px] sm:w-[300px]" />

      {/* ===================================================
          THREE.JS MOUNT
      =================================================== */}

      <div
        ref={mountRef}
        className="absolute inset-0 z-[1] h-full w-full cursor-grab active:cursor-grabbing"
      />

      {/* ===================================================
          Bottom Instruction
      =================================================== */}

      <div className="pointer-events-none absolute bottom-5 left-1/2 z-10 -translate-x-1/2 whitespace-nowrap rounded-full border border-indigo-500/30 bg-slate-950/85 px-4 py-2 shadow-xl backdrop-blur-xl">
        <p className="flex items-center gap-2 font-mono text-[10px] font-semibold text-cyan-300 sm:text-[11px]">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />

            <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
          </span>

          Drag or swipe 3D ball to rotate
        </p>
      </div>
    </div>
  );
}