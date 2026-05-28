"use client"; // This tells Next.js this code must run in the browser

import { useEffect, useRef } from "react";

export default function InteractiveBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let animationFrameId;

    // Set canvas to full window size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Mouse tracking
    let mouse = { x: -1000, y: -1000 };
    
    const handleMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };
    
    // Move mouse off-screen when it leaves the window
    const handleMouseLeave = () => {
      mouse = { x: -1000, y: -1000 };
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);

    // Particle Configuration
    const colors = [
      "rgba(192, 38, 211, 0.15)", // Fuchsia
      "rgba(6, 182, 212, 0.15)",  // Cyan
      "rgba(139, 92, 246, 0.15)", // Violet
      "rgba(255, 255, 255, 0.1)"  // Ghost White
    ];
    const shapes = ["circle", "square", "triangle"];
    let particles = [];

    // Initialize 25 geometric shapes
    for (let i = 0; i < 25; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 1.5, // X velocity
        vy: (Math.random() - 0.5) * 1.5, // Y velocity
        size: Math.random() * 20 + 15,   // Size between 15 and 35
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02
      });
    }

    // The Main Physics Loop
    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < particles.length; i++) {
        let p = particles[i];

        // 1. Update position
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        // 2. Wall Bouncing
        if (p.x - p.size < 0 || p.x + p.size > canvas.width) p.vx *= -1;
        if (p.y - p.size < 0 || p.y + p.size > canvas.height) p.vy *= -1;

        // 3. Mouse Repulsion (The "Phobia")
        let dxMouse = p.x - mouse.x;
        let dyMouse = p.y - mouse.y;
        let distMouse = Math.sqrt(dxMouse * dxMouse + dyMouse * dyMouse);
        
        if (distMouse < 150) { // If mouse is within 150px
          // Calculate force pushing away from mouse
          let force = (150 - distMouse) / 150; 
          p.vx += (dxMouse / distMouse) * force * 0.5;
          p.vy += (dyMouse / distMouse) * force * 0.5;
        }

        // 4. Particle Collisions (Bouncing off each other)
        for (let j = i + 1; j < particles.length; j++) {
          let p2 = particles[j];
          let dx = p.x - p2.x;
          let dy = p.y - p2.y;
          let dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < p.size + p2.size) {
            // Swap velocities to simulate a bounce
            let tempVx = p.vx;
            let tempVy = p.vy;
            p.vx = p2.vx;
            p.vy = p2.vy;
            p2.vx = tempVx;
            p2.vy = tempVy;
            
            // Push apart slightly to prevent them sticking together
            p.x += dx * 0.05;
            p.y += dy * 0.05;
          }
        }

        // Apply friction so they don't accelerate infinitely from the mouse
        p.vx *= 0.99;
        p.vy *= 0.99;

        // Keep a minimum speed so they don't freeze
        if (Math.abs(p.vx) < 0.2) p.vx += p.vx > 0 ? 0.1 : -0.1;
        if (Math.abs(p.vy) < 0.2) p.vy += p.vy > 0 ? 0.1 : -0.1;

        // 5. Draw the Shapes
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        ctx.strokeStyle = "rgba(255,255,255,0.05)";
        ctx.lineWidth = 1;
        
        ctx.beginPath();
        if (p.shape === "circle") {
          ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        } else if (p.shape === "square") {
          ctx.rect(-p.size, -p.size, p.size * 2, p.size * 2);
        } else if (p.shape === "triangle") {
          ctx.moveTo(0, -p.size);
          ctx.lineTo(p.size, p.size);
          ctx.lineTo(-p.size, p.size);
          ctx.closePath();
        }
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    // Handle Window Resize
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    // Cleanup when component unmounts
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  // z-0 puts it in the background, pointer-events-none allows clicks to pass through to the UI
  return <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />;
}