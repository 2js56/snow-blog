"use client";

import React, { useEffect, useRef, useCallback } from "react";
import * as THREE from "three";

interface SnowParticle {
  position: THREE.Vector3;
  velocity: THREE.Vector3;
  size: number;
  opacity: number;
  rotation: number;
  rotationSpeed: number;
}

export default function WebGLSnow() {
  const mountRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const particlesRef = useRef<THREE.Points | null>(null);
  const particlesDataRef = useRef<SnowParticle[]>([]);
  const animationIdRef = useRef<number | null>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const timeRef = useRef(0);

  const initScene = useCallback(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 5;
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true,
      powerPreference: "high-performance"
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Create snow particles
    createSnowParticles();

    // Add event listeners
    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    // Start animation
    animate();
  }, []);

  const createSnowParticles = useCallback(() => {
    if (!sceneRef.current) return;

    const particleCount = 150;
    const particles: SnowParticle[] = [];
    const positions = new Float32Array(particleCount * 3);
    const sizes = new Float32Array(particleCount);
    const opacities = new Float32Array(particleCount);

    for (let i = 0; i < particleCount; i++) {
      const particle: SnowParticle = {
        position: new THREE.Vector3(
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 20,
          (Math.random() - 0.5) * 10
        ),
        velocity: new THREE.Vector3(
          (Math.random() - 0.5) * 0.02,
          -Math.random() * 0.05 - 0.01,
          (Math.random() - 0.5) * 0.02
        ),
        size: Math.random() * 3 + 1,
        opacity: Math.random() * 0.8 + 0.2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.02
      };

      particles.push(particle);
      positions[i * 3] = particle.position.x;
      positions[i * 3 + 1] = particle.position.y;
      positions[i * 3 + 2] = particle.position.z;
      sizes[i] = particle.size;
      opacities[i] = particle.opacity;
    }

    particlesDataRef.current = particles;

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute("size", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("opacity", new THREE.BufferAttribute(opacities, 1));

    // Custom shader material for snowflakes
    const material = new THREE.ShaderMaterial({
      uniforms: {
        time: { value: 0 },
        mouse: { value: new THREE.Vector2(0, 0) },
        color: { value: new THREE.Color(0xffffff) }
      },
      vertexShader: `
        attribute float size;
        attribute float opacity;
        uniform float time;
        uniform vec2 mouse;
        varying float vOpacity;
        varying vec3 vColor;
        
        void main() {
          vOpacity = opacity;
          vColor = vec3(1.0, 1.0, 1.0);
          
          vec3 pos = position;
          
          // Add some wave motion
          pos.x += sin(time * 0.5 + position.y * 0.1) * 0.1;
          pos.z += cos(time * 0.3 + position.x * 0.1) * 0.1;
          
          // Mouse interaction
          vec2 mouseEffect = (mouse - vec2(0.5)) * 2.0;
          pos.x += mouseEffect.x * 0.5;
          pos.y -= mouseEffect.y * 0.5;
          
          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_PointSize = size * (300.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
        }
      `,
      fragmentShader: `
        uniform float time;
        varying float vOpacity;
        varying vec3 vColor;
        
        void main() {
          vec2 center = gl_PointCoord - vec2(0.5);
          float dist = length(center);
          
          if (dist > 0.5) discard;
          
          // Create snowflake shape
          float alpha = 1.0 - smoothstep(0.0, 0.5, dist);
          alpha *= vOpacity;
          
          // Add sparkle effect
          float sparkle = sin(time * 3.0 + gl_PointCoord.x * 10.0) * 0.1 + 0.9;
          alpha *= sparkle;
          
          gl_FragColor = vec4(vColor, alpha);
        }
      `,
      transparent: true,
      blending: THREE.AdditiveBlending,
      depthTest: false
    });

    const particleSystem = new THREE.Points(geometry, material);
    sceneRef.current.add(particleSystem);
    particlesRef.current = particleSystem;
  }, []);

  const updateParticles = useCallback(() => {
    if (!particlesRef.current || !particlesDataRef.current.length) return;

    const positions = particlesRef.current.geometry.attributes.position.array as Float32Array;
    const time = timeRef.current;

    particlesDataRef.current.forEach((particle, i) => {
      // Update position
      particle.position.add(particle.velocity);
      
      // Add wind effect
      particle.position.x += Math.sin(time * 0.001 + particle.position.y * 0.01) * 0.01;
      
      // Reset particle if it goes off screen
      if (particle.position.y < -10) {
        particle.position.y = 10;
        particle.position.x = (Math.random() - 0.5) * 20;
        particle.position.z = (Math.random() - 0.5) * 10;
      }
      
      if (particle.position.x > 10) particle.position.x = -10;
      if (particle.position.x < -10) particle.position.x = 10;
      
      // Update rotation
      particle.rotation += particle.rotationSpeed;
      
      // Update positions array
      positions[i * 3] = particle.position.x;
      positions[i * 3 + 1] = particle.position.y;
      positions[i * 3 + 2] = particle.position.z;
    });

    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  }, []);

  const animate = useCallback(() => {
    if (!rendererRef.current || !sceneRef.current || !cameraRef.current) return;

    timeRef.current += 16; // Approximate 60fps

    // Update particles
    updateParticles();

    // Update shader uniforms
    if (particlesRef.current) {
      const material = particlesRef.current.material as THREE.ShaderMaterial;
      material.uniforms.time.value = timeRef.current * 0.001;
      material.uniforms.mouse.value.set(mouseRef.current.x, mouseRef.current.y);
    }

    // Render scene
    rendererRef.current.render(sceneRef.current, cameraRef.current);

    // Continue animation
    animationIdRef.current = requestAnimationFrame(animate);
  }, [updateParticles]);

  const handleResize = useCallback(() => {
    if (!rendererRef.current || !cameraRef.current) return;

    cameraRef.current.aspect = window.innerWidth / window.innerHeight;
    cameraRef.current.updateProjectionMatrix();
    rendererRef.current.setSize(window.innerWidth, window.innerHeight);
  }, []);

  const handleMouseMove = useCallback((event: MouseEvent) => {
    mouseRef.current.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouseRef.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
  }, []);

  useEffect(() => {
    initScene();

    return () => {
      // Cleanup
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      
      if (rendererRef.current && mountRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement);
        rendererRef.current.dispose();
      }
      
      if (particlesRef.current) {
        particlesRef.current.geometry.dispose();
        (particlesRef.current.material as THREE.Material).dispose();
      }
    };
  }, [initScene, handleResize, handleMouseMove]);

  return (
    <div 
      ref={mountRef}
      className="fixed inset-0 pointer-events-none z-[-1]"
      aria-hidden="true"
    />
  );
}