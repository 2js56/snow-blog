"use client";

import React, { useEffect, useRef, useCallback } from "react";

interface CrackPoint {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  branches: CrackPoint[];
}

interface IceCrack {
  id: string;
  startX: number;
  startY: number;
  points: CrackPoint[];
  createdAt: number;
}

export default function IceCrackEffect() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cracksRef = useRef<IceCrack[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const animationIdRef = useRef<number | null>(null);
  const lastCrackTimeRef = useRef(0);

  const CRACK_INTERVAL = 100; // Minimum time between cracks in ms
  const MAX_CRACKS = 5;

  const initCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "9997";
    canvas.style.opacity = "0.8";

    // Start animation
    animate();
  }, []);

  const createCrack = useCallback((x: number, y: number) => {
    const now = Date.now();
    if (now - lastCrackTimeRef.current < CRACK_INTERVAL) return;
    if (cracksRef.current.length >= MAX_CRACKS) {
      cracksRef.current.shift(); // Remove oldest crack
    }

    const crack: IceCrack = {
      id: Math.random().toString(36).substr(2, 9),
      startX: x,
      startY: y,
      points: [],
      createdAt: now
    };

    // Create initial crack points
    const numInitialPoints = 3 + Math.floor(Math.random() * 4);
    for (let i = 0; i < numInitialPoints; i++) {
      const angle = (Math.PI * 2 * i) / numInitialPoints + (Math.random() - 0.5) * 0.5;
      const distance = 20 + Math.random() * 30;
      
      const point: CrackPoint = {
        x: x + Math.cos(angle) * distance,
        y: y + Math.sin(angle) * distance,
        vx: Math.cos(angle) * (1 + Math.random() * 2),
        vy: Math.sin(angle) * (1 + Math.random() * 2),
        life: 1,
        maxLife: 60 + Math.random() * 60,
        branches: []
      };
      
      crack.points.push(point);
    }

    cracksRef.current.push(crack);
    lastCrackTimeRef.current = now;
  }, []);

  const updateCracks = useCallback(() => {
    const now = Date.now();
    
    cracksRef.current = cracksRef.current.filter(crack => {
      // Remove old cracks
      if (now - crack.createdAt > 3000) return false;
      
      // Update crack points
      crack.points.forEach(point => {
        point.x += point.vx;
        point.y += point.vy;
        point.life -= 1 / point.maxLife;
        
        // Add some randomness to movement
        point.vx += (Math.random() - 0.5) * 0.1;
        point.vy += (Math.random() - 0.5) * 0.1;
        
        // Create branches occasionally
        if (Math.random() < 0.02 && point.branches.length < 3) {
          const branchAngle = Math.random() * Math.PI * 2;
          const branch: CrackPoint = {
            x: point.x,
            y: point.y,
            vx: Math.cos(branchAngle) * 1.5,
            vy: Math.sin(branchAngle) * 1.5,
            life: 1,
            maxLife: 30 + Math.random() * 30,
            branches: []
          };
          point.branches.push(branch);
        }
        
        // Update branches
        point.branches.forEach(branch => {
          branch.x += branch.vx;
          branch.y += branch.vy;
          branch.life -= 1 / branch.maxLife;
        });
        
        // Remove dead branches
        point.branches = point.branches.filter(branch => branch.life > 0);
      });
      
      return true;
    });
  }, []);

  const drawCracks = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw cracks
    cracksRef.current.forEach(crack => {
      ctx.save();
      
      // Set crack style
      ctx.strokeStyle = "rgba(0, 208, 255, 0.6)";
      ctx.lineWidth = 1;
      ctx.shadowColor = "rgba(0, 208, 255, 0.8)";
      ctx.shadowBlur = 10;
      ctx.lineCap = "round";
      ctx.lineJoin = "round";

      // Draw main crack lines
      crack.points.forEach(point => {
        if (point.life <= 0) return;

        ctx.globalAlpha = point.life;
        
        ctx.beginPath();
        ctx.moveTo(crack.startX, crack.startY);
        ctx.lineTo(point.x, point.y);
        ctx.stroke();

        // Draw branches
        point.branches.forEach(branch => {
          if (branch.life <= 0) return;
          
          ctx.globalAlpha = branch.life * 0.7;
          ctx.beginPath();
          ctx.moveTo(point.x, point.y);
          ctx.lineTo(branch.x, branch.y);
          ctx.stroke();
        });
      });
      
      ctx.restore();
    });

    // Draw mouse trail
    if (Math.abs(mouseRef.current.x - lastMouseRef.current.x) > 5 || 
        Math.abs(mouseRef.current.y - lastMouseRef.current.y) > 5) {
      
      ctx.save();
      ctx.strokeStyle = "rgba(0, 208, 255, 0.2)";
      ctx.lineWidth = 0.5;
      ctx.globalAlpha = 0.3;
      
      ctx.beginPath();
      ctx.moveTo(lastMouseRef.current.x, lastMouseRef.current.y);
      ctx.lineTo(mouseRef.current.x, mouseRef.current.y);
      ctx.stroke();
      
      ctx.restore();
      
      lastMouseRef.current = { ...mouseRef.current };
    }
  }, []);

  const animate = useCallback(() => {
    updateCracks();
    drawCracks();
    animationIdRef.current = requestAnimationFrame(animate);
  }, [updateCracks, drawCracks]);

  const handleMouseMove = useCallback((event: MouseEvent) => {
    mouseRef.current.x = event.clientX;
    mouseRef.current.y = event.clientY;
    
    // Create crack on fast mouse movement
    const dx = event.clientX - lastMouseRef.current.x;
    const dy = event.clientY - lastMouseRef.current.y;
    const speed = Math.sqrt(dx * dx + dy * dy);
    
    if (speed > 20) {
      createCrack(event.clientX, event.clientY);
    }
  }, [createCrack]);

  const handleClick = useCallback((event: MouseEvent) => {
    createCrack(event.clientX, event.clientY);
  }, [createCrack]);

  useEffect(() => {
    initCanvas();

    // Add event listeners
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("click", handleClick);

    return () => {
      // Cleanup
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("click", handleClick);
      
      const canvas = canvasRef.current;
      if (canvas && canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
    };
  }, [initCanvas, handleMouseMove, handleClick]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="ice-crack-canvas"
    />
  );
}