import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

// Import your actual section components
import HeroSection from './components/HeroSection';
import ServicesSection from './components/ServicesSection';
import VisionMissionSection from './components/VisionMissionSection';
import CoreValuesSection from './components/CoreValuesSection';
import AboutSection from './components/AboutSection';
import ObjectivesSection from './components/ObjectivesSection';

const App = () => {
  const heroCanvasRef = useRef(null);
  const servicesCanvasRef = useRef(null);
  const visionCanvasRef = useRef(null);
  const [currentAnimation, setCurrentAnimation] = useState(1);

  // Custom scroll detection hook
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      // Determine which animation should be active based on scroll position
      if (scrollY < windowHeight) {
        setCurrentAnimation(1);
      } else if (scrollY < windowHeight * 2) {
        setCurrentAnimation(2);
      } else if (scrollY < windowHeight * 3) {
        setCurrentAnimation(3);
      } else {
        setCurrentAnimation(0); // No animation for other sections
      }
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Animation cleanup function
    let cleanupFunctions = [];

    // Animation 1 - Tech Wireframe Spheres
    const setupAnimation1 = () => {
      const canvas = heroCanvasRef.current;
      if (!canvas) return;

      const scene = new THREE.Scene();
      scene.background = null;
      
      const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.25, 100);
      camera.position.set(-5, 3, 10);
      camera.lookAt(0, 2, 0);

      const renderer = new THREE.WebGLRenderer({ 
        canvas, 
        alpha: true, 
        antialias: true,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      renderer.setClearColor(0x000000, 0);

      // Lights
      const hemiLight = new THREE.HemisphereLight(0xffffff, 0x8d8d8d, 1);
      hemiLight.position.set(0, 20, 0);
      scene.add(hemiLight);

      const dirLight = new THREE.DirectionalLight(0xffffff, 1);
      dirLight.position.set(0, 20, 10);
      scene.add(dirLight);

      // Create animated wireframe objects
      const mainSphere = new THREE.Mesh(
        new THREE.SphereGeometry(2, 16, 8),
        new THREE.MeshBasicMaterial({ color: 0x00ff88, wireframe: true, transparent: true, opacity: 0.8 })
      );
      scene.add(mainSphere);

      const satellites = [];
      for (let i = 0; i < 5; i++) {
        const satellite = new THREE.Mesh(
          new THREE.SphereGeometry(0.5, 8, 6),
          new THREE.MeshBasicMaterial({ color: 0x0099ff, wireframe: true, transparent: true, opacity: 0.6 })
        );
        satellites.push(satellite);
        scene.add(satellite);
      }

      // Particles
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesCount = 500;
      const positions = new Float32Array(particlesCount * 3);

      for (let i = 0; i < particlesCount * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 20;
      }

      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particlesMaterial = new THREE.PointsMaterial({ 
        color: 0x888888, 
        size: 0.05,
        transparent: true,
        opacity: 0.6
      });
      const particles = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particles);

      const clock = new THREE.Clock();

      let animationId;
      const animate = () => {
        animationId = requestAnimationFrame(animate);
        
        const time = clock.getElapsedTime();
        
        // Animate main sphere
        mainSphere.rotation.y = time * 0.5;
        mainSphere.rotation.x = Math.sin(time * 0.3) * 0.2;

        // Animate satellites
        satellites.forEach((satellite, i) => {
          const angle = time + i * Math.PI * 2 / satellites.length;
          const radius = 4 + Math.sin(time + i) * 0.5;
          satellite.position.x = Math.cos(angle) * radius;
          satellite.position.z = Math.sin(angle) * radius;
          satellite.position.y = Math.sin(time * 2 + i) * 2;
          satellite.rotation.y = -angle;
        });

        // Animate particles
        particles.rotation.y = time * 0.1;

        renderer.render(scene, camera);
      };
      
      animate();

      const handleResize = () => {
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      };

      window.addEventListener('resize', handleResize);
      
      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', handleResize);
        renderer.dispose();
      };
    };

    // Animation 2 - Dynamic Camera System
    const setupAnimation2 = () => {
      const canvas = servicesCanvasRef.current;
      if (!canvas) return;

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(50, canvas.clientWidth / canvas.clientHeight, 1, 1000);
      camera.position.z = 250;

      const renderer = new THREE.WebGLRenderer({ 
        canvas, 
        alpha: true, 
        antialias: true,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      renderer.setClearColor(0x000000, 0);

      // Main animated object
      const mainObject = new THREE.Mesh(
        new THREE.SphereGeometry(10, 16, 8),
        new THREE.MeshBasicMaterial({ color: 0x00ff88, wireframe: true, transparent: true, opacity: 0.8 })
      );
      scene.add(mainObject);

      const childObject = new THREE.Mesh(
        new THREE.SphereGeometry(5, 16, 8),
        new THREE.MeshBasicMaterial({ color: 0xff0088, wireframe: true, transparent: true, opacity: 0.6 })
      );
      childObject.position.y = 15;
      mainObject.add(childObject);

      // Particle field
      const particlesGeometry = new THREE.BufferGeometry();
      const particlesCount = 2000;
      const positions = new Float32Array(particlesCount * 3);

      for (let i = 0; i < particlesCount * 3; i++) {
        positions[i] = THREE.MathUtils.randFloatSpread(200);
      }

      particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const particlesMaterial = new THREE.PointsMaterial({ 
        color: 0x0099ff, 
        size: 1,
        transparent: true,
        opacity: 0.6
      });
      const particles = new THREE.Points(particlesGeometry, particlesMaterial);
      scene.add(particles);

      let animationId;
      const animate = () => {
        animationId = requestAnimationFrame(animate);
        
        const time = Date.now() * 0.0005;

        // Animate main object like in the camera example
        mainObject.position.x = 70 * Math.cos(time);
        mainObject.position.z = 70 * Math.sin(time);
        mainObject.position.y = 70 * Math.sin(time);

        mainObject.children[0].position.x = 7 * Math.cos(2 * time);
        mainObject.children[0].position.z = 7 * Math.sin(time);

        // Rotate particles
        particles.rotation.y = time * 0.2;

        camera.lookAt(mainObject.position);

        renderer.render(scene, camera);
      };
      
      animate();

      const handleResize = () => {
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', handleResize);
        renderer.dispose();
      };
    };

    // Animation 3 - Animated Spline Curves
    const setupAnimation3 = () => {
      const canvas = visionCanvasRef.current;
      if (!canvas) return;

      const scene = new THREE.Scene();

      const camera = new THREE.PerspectiveCamera(40, canvas.clientWidth / canvas.clientHeight, 1, 1000);
      camera.position.set(-40, 0, 60);

      const renderer = new THREE.WebGLRenderer({ 
        canvas, 
        alpha: true, 
        antialias: true,
        powerPreference: "high-performance"
      });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      renderer.setClearColor(0x000000, 0);

      // Create animated spline curves
      const points = [];
      for (let i = -30; i < 30; i++) {
        const t = i / 3;
        points.push(new THREE.Vector3(t * Math.sin(2 * t), t, t * Math.cos(2 * t)));
      }

      const spline = new THREE.CatmullRomCurve3(points);
      const divisions = Math.round(3 * points.length);
      const linePositions = [];
      const colors = [];

      for (let i = 0; i < divisions; i++) {
        const t = i / divisions;
        const point = spline.getPoint(t);
        linePositions.push(point.x, point.y, point.z);

        const color = new THREE.Color();
        color.setHSL(t, 1.0, 0.5);
        colors.push(color.r, color.g, color.b);
      }

      // Create multiple animated lines
      const lines = [];
      for (let j = 0; j < 3; j++) {
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
        geometry.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3));

        const material = new THREE.LineBasicMaterial({
          vertexColors: true,
          transparent: true,
          opacity: 0.8
        });

        const line = new THREE.Line(geometry, material);
        line.scale.set(0.3 + j * 0.2, 0.3 + j * 0.2, 0.3 + j * 0.2);
        lines.push(line);
        scene.add(line);
      }

      // Add some connecting nodes
      const nodeGeometry = new THREE.SphereGeometry(0.5, 8, 6);
      const nodes = [];
      for (let i = 0; i < 15; i++) {
        const material = new THREE.MeshBasicMaterial({
          color: new THREE.Color().setHSL(i / 15, 0.8, 0.6),
          transparent: true,
          opacity: 0.8
        });
        const node = new THREE.Mesh(nodeGeometry, material);
        const point = spline.getPoint(i / 15);
        node.position.copy(point).multiplyScalar(0.5);
        nodes.push(node);
        scene.add(node);
      }

      const clock = new THREE.Clock();

      let animationId;
      const animate = () => {
        animationId = requestAnimationFrame(animate);
        
        const time = clock.getElapsedTime();

        // Animate lines
        lines.forEach((line, i) => {
          line.rotation.y = time * 0.1 * (i + 1);
          line.rotation.x = Math.sin(time + i) * 0.2;
        });

        // Animate nodes
        nodes.forEach((node, i) => {
          const scale = 1 + Math.sin(time * 2 + i) * 0.3;
          node.scale.set(scale, scale, scale);
          node.rotation.y = time + i;
        });

        // Camera movement
        camera.position.x = Math.cos(time * 0.1) * 60;
        camera.position.z = Math.sin(time * 0.1) * 60;
        camera.lookAt(scene.position);

        renderer.render(scene, camera);
      };
      
      animate();

      const handleResize = () => {
        camera.aspect = canvas.clientWidth / canvas.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(canvas.clientWidth, canvas.clientHeight);
      };

      window.addEventListener('resize', handleResize);

      return () => {
        cancelAnimationFrame(animationId);
        window.removeEventListener('resize', handleResize);
        renderer.dispose();
      };
    };

    // Setup all animations
    const cleanup1 = setupAnimation1();
    const cleanup2 = setupAnimation2();
    const cleanup3 = setupAnimation3();

    cleanupFunctions = [cleanup1, cleanup2, cleanup3];

    return () => {
      cleanupFunctions.forEach(cleanup => cleanup && cleanup());
    };
  }, []);

  return (
    <div style={{ margin: 0, padding: 0, fontFamily: 'Arial, sans-serif' }}>
      <div style={{ position: 'relative' }}>
        <canvas 
          ref={heroCanvasRef}
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%',
            opacity: currentAnimation === 1 ? 1 : 0.3,
            transition: 'opacity 0.5s ease',
            zIndex: -1,
            pointerEvents: 'none'
          }}
        />
        <HeroSection />
      </div>
      
      <div style={{ position: 'relative' }}>
        <canvas 
          ref={servicesCanvasRef}
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%',
            opacity: currentAnimation === 2 ? 1 : 0.3,
            transition: 'opacity 0.5s ease',
            zIndex: -1,
            pointerEvents: 'none'
          }}
        />
        <ServicesSection />
      </div>
      
      <div style={{ position: 'relative' }}>
        <canvas 
          ref={visionCanvasRef}
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            width: '100%', 
            height: '100%',
            opacity: currentAnimation === 3 ? 1 : 0.3,
            transition: 'opacity 0.5s ease',
            zIndex: -1,
            pointerEvents: 'none'
          }}
        />
        <VisionMissionSection />
      </div>
      
      <CoreValuesSection />
      <AboutSection />
      <ObjectivesSection />
    </div>
  );
};

export default App;