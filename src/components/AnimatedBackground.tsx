"use client";

import { useEffect, useRef } from "react";

// Move the class outside of the React component to satisfy the Next.js SWC compiler
class Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;

  constructor(canvasWidth: number, canvasHeight: number) {
    // Properties are now definitely assigned upon instantiation
    this.x = Math.random() * canvasWidth;
    this.y = Math.random() * canvasHeight;
    // Slow, smooth drift
    this.vx = (Math.random() - 0.5) * 0.4; 
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 1.5 + 0.5;
  }

  update(canvasWidth: number, canvasHeight: number) {
    this.x += this.vx;
    this.y += this.vy;

    // Wrap around screen edges smoothly
    if (this.x < 0) this.x = canvasWidth;
    if (this.x > canvasWidth) this.x = 0;
    if (this.y < 0) this.y = canvasHeight;
    if (this.y > canvasHeight) this.y = 0;
  }

  draw(ctx: CanvasRenderingContext2D) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(147, 197, 253, 0.4)"; // Soft blue/teal glow
    ctx.fill();
  }
}

export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let particles: Particle[] = [];
    
    // Respect accessibility settings for users who prefer reduced motion
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const initParticles = () => {
      particles = [];
      // Cap particle count on mobile for smooth performance
      const particleCount = window.innerWidth < 768 ? 35 : 80;
      for (let i = 0; i < particleCount; i++) {
        // Pass canvas dimensions to the constructor
        particles.push(new Particle(canvas.width, canvas.height));
      }
    };

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initParticles();
    };

    const drawLines = () => {
      if (prefersReducedMotion) return;
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          // Connect particles if they are close enough
          if (distance < 120) {
            ctx.beginPath();
            // Opacity fades as distance increases
            ctx.strokeStyle = `rgba(147, 197, 253, ${0.12 - distance / 1000})`; 
            ctx.lineWidth = 0.5;
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      // Clear the canvas for the next frame
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Create a soft, deep gradient base
      const gradient = ctx.createRadialGradient(
        canvas.width / 2, canvas.height / 2, 0,
        canvas.width / 2, canvas.height / 2, canvas.width
      );
      gradient.addColorStop(0, "rgba(15, 23, 42, 1)"); // Slate-900 center
      gradient.addColorStop(1, "rgba(2, 6, 23, 1)");   // Slate-950 edges
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Only animate particles if reduced motion is not requested
      if (!prefersReducedMotion) {
        particles.forEach((p) => {
          p.update(canvas.width, canvas.height);
          p.draw(ctx);
        });
        drawLines();
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    // Initialization
    window.addEventListener("resize", resizeCanvas);
    resizeCanvas();
    animate();

    // Cleanup on unmount
    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      // Added opacity-90 here, removed the style attribute
      className="fixed inset-0 w-full h-full pointer-events-none -z-10 opacity-90"
    />
  );
}