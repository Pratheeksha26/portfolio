import React, { useEffect, useRef } from 'react';

export const NeuralBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    const particleCount = 45; 
    const connectionDistance = 300;
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    handleResize();

    class Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
      color: string;
      glowColor: string;
      baseColor: { r: number, g: number, b: number };

      constructor() {
        this.x = Math.random() * canvas!.width;
        this.y = Math.random() * canvas!.height;
        this.vx = (Math.random() - 0.5) * 0.25;
        this.vy = (Math.random() - 0.5) * 0.25;
        this.size = Math.random() * 1.5 + 1;
        
        const roll = Math.random();
        if (roll > 0.85) {
          this.baseColor = { r: 251, g: 191, b: 36 }; // Gold
          this.color = '#fbbf24';
          this.glowColor = 'rgba(251, 191, 36, 0.3)';
        } else if (roll > 0.45) {
          this.baseColor = { r: 168, g: 85, b: 247 }; // Purple
          this.color = '#a855f7';
          this.glowColor = 'rgba(168, 85, 247, 0.3)';
        } else {
          this.baseColor = { r: 6, g: 182, b: 212 }; // Cyan
          this.color = '#06b6d4';
          this.glowColor = 'rgba(6, 182, 212, 0.3)';
        }
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > canvas!.width) this.vx *= -1;
        if (this.y < 0 || this.y > canvas!.height) this.vy *= -1;
      }

      draw() {
        if (!ctx) return;
        
        const gradient = ctx.createRadialGradient(this.x, this.y, 0, this.x, this.y, this.size * 6);
        gradient.addColorStop(0, this.glowColor);
        gradient.addColorStop(1, 'rgba(0,0,0,0)');
        
        ctx.globalCompositeOperation = 'lighter';
        ctx.beginPath();
        ctx.fillStyle = gradient;
        ctx.arc(this.x, this.y, this.size * 6, 0, Math.PI * 2);
        ctx.fill();

        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.7)'; 
        ctx.fill();
        ctx.globalCompositeOperation = 'source-over';
      }
    }

    const init = () => {
      particles = [];
      for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
      }
    };

    const animate = (time: number) => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < connectionDistance) {
            const opacity = (1 - distance / connectionDistance) * 0.2;
            
            const midX = (particles[i].x + particles[j].x) / 2 + Math.sin(time * 0.0005 + i) * 20;
            const midY = (particles[i].y + particles[j].y) / 2 + Math.cos(time * 0.0005 + j) * 20;
            
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.quadraticCurveTo(midX, midY, particles[j].x, particles[j].y);
            
            const color = particles[i].baseColor;
            ctx.strokeStyle = `rgba(${color.r}, ${color.g}, ${color.b}, ${opacity})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();

            const pulseT = (time * 0.0008 + i * 0.5) % 1;
            const px = (1 - pulseT) * (1 - pulseT) * particles[i].x + 2 * (1 - pulseT) * pulseT * midX + pulseT * pulseT * particles[j].x;
            const py = (1 - pulseT) * (1 - pulseT) * particles[i].y + 2 * (1 - pulseT) * pulseT * midY + pulseT * pulseT * particles[j].y;
            
            ctx.beginPath();
            ctx.arc(px, py, 1, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(255, 255, 255, ${opacity * 1.2})`;
            ctx.fill();
          }
        }
      }

      for (let i = 0; i < particles.length; i++) {
        particles[i].update();
        particles[i].draw();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    init();
    requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-full h-full -z-10 pointer-events-none opacity-30"
      style={{ background: 'transparent' }}
    />
  );
};
