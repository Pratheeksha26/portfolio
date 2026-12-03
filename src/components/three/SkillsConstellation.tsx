import { useEffect, useMemo, useRef, useState } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { SKILL_GROUPS } from "@/data/skills";
import { readCssHslColor, type GraphicsTier } from "@/lib/3d";
import { notifyScrollActivity } from "@/lib/scrollState";
import { stageState, subscribeStageState } from "@/lib/stageState";

interface SkillsConstellationProps {
  tier: Exclude<GraphicsTier, "off">;
}

export function SkillsConstellation({ tier }: SkillsConstellationProps) {
  const [inView, setInView] = useState(false);
  const groupRef = useRef<THREE.Group>(null);
  const meshRef = useRef<THREE.InstancedMesh>(null);
  const { viewport } = useThree();

  const skills = useMemo(
    () =>
      SKILL_GROUPS.flatMap((group) =>
        group.items.map((item) => ({
          name: item.name,
          group: group.title,
        }))
      ),
    []
  );

  // Observe #skills section visibility so the constellation only renders when in view
  useEffect(() => {
    const el = document.getElementById("skills");
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
        if (entry.isIntersecting) notifyScrollActivity();
      },
      { threshold: 0.08 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    return subscribeStageState(() => {
      if (inView) notifyScrollActivity();
    });
  }, [inView]);

  const { geometry, material, nodePositions, baseColor, highlightColor } =
    useMemo(() => {
      const geo = new THREE.SphereGeometry(0.065, 10, 10);
      const primary = new THREE.Color(
        readCssHslColor("--primary", "#22d3ee")
      );
      const base = new THREE.Color("#38bdf8").multiplyScalar(0.55);
      const mat = new THREE.MeshBasicMaterial({
        color: "#ffffff",
        transparent: true,
        opacity: 0.65,
      });

      // Fibonacci sphere distribution
      const n = skills.length;
      const radius = tier === "lite" ? 1.05 : 1.35;
      const pts: THREE.Vector3[] = [];
      const goldenAngle = Math.PI * (3 - Math.sqrt(5));

      for (let i = 0; i < n; i++) {
        const y = 1 - (i / Math.max(n - 1, 1)) * 2;
        const r = Math.sqrt(Math.max(1 - y * y, 0));
        const theta = goldenAngle * i;
        pts.push(
          new THREE.Vector3(
            Math.cos(theta) * r * radius,
            y * radius,
            Math.sin(theta) * r * radius
          )
        );
      }

      return {
        geometry: geo,
        material: mat,
        nodePositions: pts,
        baseColor: base,
        highlightColor: primary,
      };
    }, [skills.length, tier]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      material.dispose();
    };
  }, [geometry, material]);

  const dummy = useMemo(() => new THREE.Object3D(), []);
  const tempColor = useMemo(() => new THREE.Color(), []);

  useFrame((state, delta) => {
    const grp = groupRef.current;
    const mesh = meshRef.current;
    if (!grp || !mesh || !inView) return;

    const dt = Math.min(delta, 0.05);
    const t = state.clock.getElapsedTime();

    grp.position.x = viewport.width * 0.28;
    grp.position.y = 0;
    grp.position.z = -1.6;
    grp.rotation.y += dt * 0.16;
    grp.rotation.x = Math.sin(t * 0.25) * 0.12;

    const hoveredName = stageState.hoveredSkillName;

    for (let i = 0; i < skills.length; i++) {
      const pos = nodePositions[i];
      const isHighlighted = hoveredName === skills[i].name;

      dummy.position.copy(pos);
      const scale = isHighlighted ? 2.1 : 1.0;
      dummy.scale.setScalar(scale);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      tempColor.copy(isHighlighted ? highlightColor : baseColor);
      mesh.setColorAt(i, tempColor);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  });

  if (!inView) return null;

  return (
    <group ref={groupRef}>
      <instancedMesh
        ref={meshRef}
        args={[geometry, material, skills.length]}
      />
    </group>
  );
}
