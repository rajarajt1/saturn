import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const SaturnHeroCanvas = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.z = 10;

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Create procedural Saturn texture (stripes gradient)
    const createSaturnTexture = () => {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');
      if (!ctx) return null;

      const grad = ctx.createLinearGradient(0, 0, 0, 512);
      grad.addColorStop(0.0, '#0c0f24'); // deep indigo poles
      grad.addColorStop(0.2, '#1e2456');
      grad.addColorStop(0.35, '#6366f1'); // brand indigo
      grad.addColorStop(0.48, '#8b5cf6'); // brand purple
      grad.addColorStop(0.52, '#06b6d4'); // cyber cyan equator
      grad.addColorStop(0.55, '#0891b2');
      grad.addColorStop(0.68, '#8b5cf6');
      grad.addColorStop(0.85, '#1e2456');
      grad.addColorStop(1.0, '#0c0f24');

      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 512, 512);

      // Add horizontal banding details
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      for (let i = 0; i < 512; i += 8) {
        if (Math.random() > 0.5) {
          ctx.fillRect(0, i, 512, 2 + Math.random() * 4);
        }
      }
      return new THREE.CanvasTexture(canvas);
    };

    const saturnTexture = createSaturnTexture();

    // 5. Create Saturn Planet
    const planetGeometry = new THREE.SphereGeometry(2.2, 64, 64);
    const planetMaterial = new THREE.MeshStandardMaterial({
      map: saturnTexture,
      roughness: 0.8,
      metalness: 0.15,
      bumpScale: 0.05
    });
    const planetMesh = new THREE.Mesh(planetGeometry, planetMaterial);

    // 6. Create Saturn Rings using a particle system
    const ringParticlesCount = 6000;
    const ringGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(ringParticlesCount * 3);
    const colors = new Float32Array(ringParticlesCount * 3);

    const innerRadius = 3.2;
    const outerRadius = 5.8;

    const colorIndigo = new THREE.Color('#6366f1');
    const colorCyan = new THREE.Color('#06b6d4');
    const colorPurple = new THREE.Color('#8b5cf6');

    for (let i = 0; i < ringParticlesCount; i++) {
      // Radius distribution with divisions/gaps to simulate rings (e.g. Cassini Division)
      let r = innerRadius + Math.random() * (outerRadius - innerRadius);
      
      // Simulate Cassini Division gap
      if (r > 4.3 && r < 4.65 && Math.random() > 0.1) {
        r = innerRadius + Math.random() * (outerRadius - innerRadius);
      }

      const angle = Math.random() * Math.PI * 2;
      const x = Math.cos(angle) * r;
      const z = Math.sin(angle) * r;
      const y = (Math.random() - 0.5) * 0.04; // ring thickness

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      // Dynamic color banding
      const ratio = (r - innerRadius) / (outerRadius - innerRadius);
      let mixedColor;
      if (ratio < 0.3) {
        mixedColor = colorIndigo.clone().lerp(colorCyan, ratio / 0.3);
      } else if (ratio < 0.6) {
        mixedColor = colorCyan.clone().lerp(colorPurple, (ratio - 0.3) / 0.3);
      } else {
        mixedColor = colorPurple.clone().lerp(colorIndigo, (ratio - 0.6) / 0.4);
      }

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    ringGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    ringGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const ringMaterial = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending
    });

    const ringPoints = new THREE.Points(ringGeometry, ringMaterial);

    // Create Saturn group and set standard tilt
    const saturnGroup = new THREE.Group();
    saturnGroup.add(planetMesh);
    saturnGroup.add(ringPoints);
    saturnGroup.rotation.x = 0.45; // 25 degree axial tilt
    saturnGroup.rotation.z = 0.1;
    scene.add(saturnGroup);

    // 7. Starfield Background
    const starsCount = 1000;
    const starsGeometry = new THREE.BufferGeometry();
    const starsPositions = new Float32Array(starsCount * 3);
    const starsColors = new Float32Array(starsCount * 3);

    for (let i = 0; i < starsCount; i++) {
      starsPositions[i * 3] = (Math.random() - 0.5) * 50;
      starsPositions[i * 3 + 1] = (Math.random() - 0.5) * 50;
      starsPositions[i * 3 + 2] = (Math.random() - 0.5) * 50 - 10;

      const brightness = 0.4 + Math.random() * 0.6;
      starsColors[i * 3] = brightness * 0.8;
      starsColors[i * 3 + 1] = brightness * 0.9;
      starsColors[i * 3 + 2] = brightness;
    }

    starsGeometry.setAttribute('position', new THREE.BufferAttribute(starsPositions, 3));
    starsGeometry.setAttribute('color', new THREE.BufferAttribute(starsColors, 3));

    const starsMaterial = new THREE.PointsMaterial({
      size: 0.06,
      vertexColors: true,
      transparent: true,
      opacity: 0.6,
      sizeAttenuation: true
    });

    const starsPoints = new THREE.Points(starsGeometry, starsMaterial);
    scene.add(starsPoints);

    // 8. Lighting Setup
    const ambientLight = new THREE.AmbientLight(0x0e112a, 1.8);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 4.0);
    sunLight.position.set(-6, 3, 5);
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0x06b6d4, 3.0);
    rimLight.position.set(6, -3, -5);
    scene.add(rimLight);

    // 9. Interactive Parallax Mouse Move Hook
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const onMouseMove = (event) => {
      mouseX = (event.clientX / window.innerWidth) - 0.5;
      mouseY = (event.clientY / window.innerHeight) - 0.5;
    };

    window.addEventListener('mousemove', onMouseMove);

    // 10. Animation Loop
    let animationFrameId;
    const animate = () => {
      // Rotation
      planetMesh.rotation.y += 0.0015;
      ringPoints.rotation.y += 0.0008;
      starsPoints.rotation.y += 0.0001;

      // Mouse Parallax Lerping
      targetX += (mouseX - targetX) * 0.04;
      targetY += (mouseY - targetY) * 0.04;

      saturnGroup.rotation.y = targetX * 0.6;
      saturnGroup.rotation.x = 0.45 + targetY * 0.4;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 11. Responsive window resizing
    const handleResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const resizeObserver = new ResizeObserver(() => {
      handleResize();
    });
    resizeObserver.observe(container);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      planetGeometry.dispose();
      planetMaterial.dispose();
      ringGeometry.dispose();
      ringMaterial.dispose();
      starsGeometry.dispose();
      starsMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="hero-3d-container" />;
};

export default SaturnHeroCanvas;
