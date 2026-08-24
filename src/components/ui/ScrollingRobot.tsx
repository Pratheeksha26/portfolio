import { motion, useScroll, useTransform, useVelocity, useSpring, useMotionValueEvent } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Robot3D } from "@/components/ui/Robot3D";

export function ScrollingRobot() {
  const { scrollYProgress } = useScroll();
  
  // Apply spring to smooth out the scroll progress
  const smoothScroll = useSpring(scrollYProgress, { 
    stiffness: 40, 
    damping: 20, 
    restDelta: 0.001 
  });

  const [windowWidth, setWindowWidth] = useState(typeof window !== "undefined" ? window.innerWidth : 1200);

  useEffect(() => {
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const isMobile = windowWidth < 1024;

  // Transform values based on smoothed scroll progress (0 to 1)
  // More fluid and natural wandering path
  const xNum = useTransform(
    smoothScroll,
    [0, 0.25, 0.5, 0.75, 1],
    isMobile ? [0, 0, 0, 0, 0] : [0, -60, -15, -70, -25]
  );
  
  const x = useTransform(xNum, (val) => `${val}vw`);

  // Directional facing logic
  const [direction, setDirection] = useState(1); // 1 for right, -1 for left
  const prevX = useRef(0);

  useMotionValueEvent(xNum, "change", (latest) => {
    if (latest > prevX.current + 0.1) {
      if (direction !== 1) setDirection(1); // moving right
    } else if (latest < prevX.current - 0.1) {
      if (direction !== -1) setDirection(-1); // moving left
    }
    prevX.current = latest;
  });

  const yScroll = useTransform(smoothScroll, [0, 1], ["0vh", "55vh"]);
  
  // Velocity-based rotation (tilt): leans left when moving left, leans right when moving right
  const xVelocity = useVelocity(xNum);
  const smoothXVelocity = useSpring(xVelocity, { damping: 50, stiffness: 400 });
  // Map horizontal velocity (vw/sec) to rotation degrees - reduced tilt for smoother look
  const rotate = useTransform(smoothXVelocity, [-50, 0, 50], [-45, 0, 45], { clamp: true });
  
  // Scale: slightly larger at the very top (0), scales down quickly as it leaves the hero section
  const scale = useTransform(
    smoothScroll, 
    [0, 0.1, 1], 
    isMobile ? [1, 0.6, 0.6] : [1.2, 0.7, 0.5]
  );

  return (
    <motion.div
      className="fixed top-[20vh] right-[5vw] z-30 pointer-events-none"
      style={{
        x,
        y: yScroll,
        rotate,
        scale,
        transformOrigin: "center right",
      }}
    >
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div className="w-[300px] h-[300px] md:w-[500px] md:h-[500px] pointer-events-auto">
          <Robot3D direction={direction} />
        </div>
      </motion.div>
    </motion.div>
  );
}
