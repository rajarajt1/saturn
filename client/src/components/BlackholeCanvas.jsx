import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const BlackholeCanvas = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const container = containerRef.current;
    const width = container.clientWidth;
    const height = container.clientHeight;

    // 1. Scene setup
    const scene = new THREE.Scene();

    // 2. Camera setup
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.z = 8;
    camera.position.y = 2.5;
    camera.lookAt(0, 0, 0);

    // 3. Renderer setup
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // 4. Blackhole Singularity (Event Horizon)
    const singularityGeometry = new THREE.SphereGeometry(1.2, 32, 32);
    const singularityMaterial = new THREE.MeshBasicMaterial({ color: 0x010206 });
    const singularity = new THREE.Mesh(singularityGeometry, singularityMaterial);
    scene.add(singularity);

    // Volumetric glow border
    const glowGeometry = new THREE.SphereGeometry(1.25, 32, 32);
    const glowMaterial = new THREE.MeshBasicMaterial({
      color: 0x06b6d4,
      transparent: true,
      opacity: 0.2,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide
    });
    const glow = new THREE.Mesh(glowGeometry, glowMaterial);
    scene.add(glow);

    // 5. Swirling Accretion Disk (Particles)
    const particleCount = 2200;
    const particleGeometry = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    // Physics helper arrays
    const radii = new Float32Array(particleCount);
    const angles = new Float32Array(particleCount);
    const speeds = new Float32Array(particleCount);

    const innerRadius = 1.35;
    const outerRadius = 4.2;

    const colorCyan = new THREE.Color('#06b6d4'); // hot cyan inner
    const colorPurple = new THREE.Color('#8b5cf6'); // purple mid
    const colorDark = new THREE.Color('#0b0e26'); // dark outer fade

    for (let i = 0; i < particleCount; i++) {
      // Denser distribution near event horizon
      const r = innerRadius + Math.pow(Math.random(), 2.0) * (outerRadius - innerRadius);
      const angle = Math.random() * Math.PI * 2;
      
      // Keplerian orbit: speed decreases farther from center
      const speed = 0.015 * (1.0 / Math.sqrt(r));

      radii[i] = r;
      angles[i] = angle;
      speeds[i] = speed;

      // Position
      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 0.08 * (outerRadius - r); // thinner dispersion at the edge
      positions[i * 3 + 2] = Math.sin(angle) * r;

      // Color banding (Cyan -> Purple -> Dark Indigo)
      const ratio = (r - innerRadius) / (outerRadius - innerRadius);
      let mixedColor;
      if (ratio < 0.4) {
        mixedColor = colorCyan.clone().lerp(colorPurple, ratio / 0.4);
      } else {
        mixedColor = colorPurple.clone().lerp(colorDark, (ratio - 0.4) / 0.6);
      }

      colors[i * 3] = mixedColor.r;
      colors[i * 3 + 1] = mixedColor.g;
      colors[i * 3 + 2] = mixedColor.b;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
      sizeAttenuation: true,
      blending: THREE.AdditiveBlending
    });

    const accretionDisk = new THREE.Points(particleGeometry, particleMaterial);
    
    // Group to hold blackhole systems (tilted)
    const blackholeGroup = new THREE.Group();
    blackholeGroup.add(accretionDisk);
    blackholeGroup.rotation.x = 0.4; // tilt disk plane
    blackholeGroup.rotation.z = -0.05;
    scene.add(blackholeGroup);

    // 6. Interactive states
    let isHovered = false;
    let targetSpeedMultiplier = 1.0;
    let currentSpeedMultiplier = 1.0;
    let targetTiltX = 0.4;
    let currentTiltX = 0.4;

    const onMouseEnter = () => {
      isHovered = true;
      targetSpeedMultiplier = 2.5; // Spin faster
      targetTiltX = 0.65; // Tilt disk more on hover to show depth
    };

    const onMouseLeave = () => {
      isHovered = false;
      targetSpeedMultiplier = 1.0;
      targetTiltX = 0.4;
    };

    container.addEventListener('mouseenter', onMouseEnter);
    container.addEventListener('mouseleave', onMouseLeave);

    // 7. Animation loop
    let animationFrameId;
    const positionAttribute = particleGeometry.getAttribute('position');
    let time = 0;

    const animate = () => {
      time += 0.01;

      // Smooth transition of speeds and tilt
      currentSpeedMultiplier += (targetSpeedMultiplier - currentSpeedMultiplier) * 0.08;
      currentTiltX += (targetTiltX - currentTiltX) * 0.06;

      blackholeGroup.rotation.x = currentTiltX;
      
      // Update individual particles
      for (let i = 0; i < particleCount; i++) {
        // Increment angle
        angles[i] += speeds[i] * currentSpeedMultiplier;

        // Radii wave ripple effect
        const r = radii[i];
        const wave = Math.sin(angles[i] * 3 + time * 1.5) * 0.02 * (outerRadius - r);

        // Update positions array
        positionAttribute.setX(i, Math.cos(angles[i]) * r);
        positionAttribute.setY(i, wave + (Math.sin(angles[i] * 2 + time * 0.5) * 0.01 * (outerRadius - r)));
        positionAttribute.setZ(i, Math.sin(angles[i]) * r);
      }

      positionAttribute.needsUpdate = true;

      // Rotate event horizon and glow slightly
      singularity.rotation.y += 0.002;
      glow.rotation.y -= 0.001;

      renderer.render(scene, camera);
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    // 8. Resizing handler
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
      container.removeEventListener('mouseenter', onMouseEnter);
      container.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(animationFrameId);
      resizeObserver.disconnect();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      singularityGeometry.dispose();
      singularityMaterial.dispose();
      glowGeometry.dispose();
      glowMaterial.dispose();
      particleGeometry.dispose();
      particleMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="blackhole-3d-container" />;
};

export default BlackholeCanvas;
