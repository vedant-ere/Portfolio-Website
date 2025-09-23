import React, { useRef, useEffect } from 'react';
import * as THREE from 'three';

const SkillsSphere = () => {
  const mountRef = useRef(null);
  const frameRef = useRef(null);

  // Your skills data
  const skills = [
    'React.js', 'Node.js', 'JavaScript', 'MongoDB', 'Express.js',
    'Next.js', 'TailwindCSS', 'Three.js', 'MySQL', 'C++',
    'Java', 'HTML', 'CSS', 'Redux', 'Git', 'Python'
  ];

  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      60,
      mountRef.current.clientWidth / mountRef.current.clientHeight,
      0.1,
      1000
    );
    camera.position.set(0, 0, 8);

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true, 
      alpha: true 
    });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.setClearColor(0x000000, 0);
    mountRef.current.appendChild(renderer.domElement);

    // Create central wireframe sphere
    const sphereGeometry = new THREE.SphereGeometry(3, 24, 24);
    const sphereMaterial = new THREE.MeshBasicMaterial({ 
      color: 0x6366f1, 
      wireframe: true, 
      transparent: true, 
      opacity: 0.15 
    });
    const centralSphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(centralSphere);

    // Create skill objects with HTML labels
    const skillObjects = [];
    const skillGroup = new THREE.Group();
    const htmlLabels = []; // Store HTML label references

    // Skill colors
    const skillColors = [
      0x61dafb, // React blue
      0x68a063, // Node green  
      0xf7df1e, // JS yellow
      0x4db33d, // Mongo green
      0x68a063, // Express green
      0xffffff, // Next white
      0x38bdf8, // Tailwind blue
      0x049ef4, // Three.js blue
      0x00758f, // MySQL blue
      0x659ad2, // C++ blue
      0xed8b00, // Java orange
      0xe34c26, // HTML orange
      0x1572b6, // CSS blue
      0x764abc, // Redux purple
      0xf1502f, // Git red
      0x3776ab  // Python blue
    ];

    // Create HTML overlay for text labels
    const labelContainer = document.createElement('div');
    labelContainer.style.position = 'absolute';
    labelContainer.style.top = '0';
    labelContainer.style.left = '0';
    labelContainer.style.width = '100%';
    labelContainer.style.height = '100%';
    labelContainer.style.pointerEvents = 'none';
    labelContainer.style.zIndex = '100';
    mountRef.current.appendChild(labelContainer);

    skills.forEach((skill, index) => {
      // Create 3D object
      const geometries = [
        new THREE.SphereGeometry(0.15, 12, 12),
        new THREE.BoxGeometry(0.25, 0.25, 0.25),
        new THREE.ConeGeometry(0.12, 0.3, 8),
        new THREE.CylinderGeometry(0.1, 0.1, 0.3, 8)
      ];
      
      const geometry = geometries[index % geometries.length];
      
      const material = new THREE.MeshBasicMaterial({ 
        color: skillColors[index % skillColors.length],
        transparent: false,
        opacity: 1
      });
      
      const skillMesh = new THREE.Mesh(geometry, material);

      // Position using Fibonacci sphere
      const goldenRatio = (1 + Math.sqrt(5)) / 2;
      const i = index - skills.length / 2;
      const theta = 2 * Math.PI * i / goldenRatio;
      const phi = Math.acos(1 - 2 * (index + 0.5) / skills.length);
      
      const radius = 4;
      skillMesh.position.x = radius * Math.sin(phi) * Math.cos(theta);
      skillMesh.position.y = radius * Math.sin(phi) * Math.sin(theta);
      skillMesh.position.z = radius * Math.cos(phi);

      skillMesh.userData = {
        originalPosition: skillMesh.position.clone(),
        skill: skill,
        rotationSpeed: 0.02 + Math.random() * 0.03,
        floatPhase: Math.random() * Math.PI * 2
      };

      skillGroup.add(skillMesh);
      skillObjects.push(skillMesh);

      // Create HTML text label
      const label = document.createElement('div');
      label.textContent = skill;
      label.style.position = 'absolute';
      label.style.color = '#ffffff';
      label.style.fontSize = '12px';
      label.style.fontFamily = 'Fira Code, monospace';
      label.style.fontWeight = 'bold';
      label.style.textShadow = '2px 2px 4px rgba(0,0,0,0.8)';
      label.style.whiteSpace = 'nowrap';
      label.style.transform = 'translate(-50%, -50%)';
      label.style.pointerEvents = 'none';
      label.style.userSelect = 'none';
      label.style.zIndex = '101';
      
      labelContainer.appendChild(label);
      htmlLabels.push({ element: label, object: skillMesh });
    });

    scene.add(skillGroup);

    // Function to update label positions
    const updateLabelPositions = () => {
      htmlLabels.forEach(({ element, object }) => {
        const vector = object.position.clone();
        vector.project(camera);

        const x = (vector.x * 0.5 + 0.5) * mountRef.current.clientWidth;
        const y = (vector.y * -0.5 + 0.5) * mountRef.current.clientHeight;

        // Hide labels that are behind the camera
        if (vector.z > 1) {
          element.style.display = 'none';
        } else {
          element.style.display = 'block';
          element.style.left = x + 'px';
          element.style.top = y + 'px';
          
          // Fade out labels that are further away or behind objects
          const distance = camera.position.distanceTo(object.position);
          const opacity = Math.max(0.3, 1 - (distance - 6) / 4);
          element.style.opacity = opacity;
        }
      });
    };

    // Mouse interaction
    let mouse = new THREE.Vector2();
    let raycaster = new THREE.Raycaster();
    
    const onMouseMove = (event) => {
      if (!mountRef.current) return;
      const rect = mountRef.current.getBoundingClientRect();
      mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    };

    mountRef.current.addEventListener('mousemove', onMouseMove);

    // Animation loop
    const animate = () => {
      frameRef.current = requestAnimationFrame(animate);

      const time = Date.now() * 0.001;

      // Rotate central wireframe sphere
      centralSphere.rotation.x = time * 0.3;
      centralSphere.rotation.y = time * 0.2;

      // Rotate the entire skill group
      skillGroup.rotation.y = time * 0.1;
      skillGroup.rotation.x = time * 0.05;

      // Update raycaster for mouse interaction
      raycaster.setFromCamera(mouse, camera);
      const intersects = raycaster.intersectObjects(skillObjects);

      // Reset all objects and labels
      skillObjects.forEach((obj, index) => {
        obj.scale.setScalar(1);
        htmlLabels[index].element.style.fontSize = '12px';
        htmlLabels[index].element.style.color = '#ffffff';
      });

      // Highlight hovered object
      if (intersects.length > 0) {
        const hoveredObject = intersects[0].object;
        const hoveredIndex = skillObjects.indexOf(hoveredObject);
        
        hoveredObject.scale.setScalar(1.5);
        mountRef.current.style.cursor = 'pointer';
        
        // Highlight corresponding label
        if (htmlLabels[hoveredIndex]) {
          htmlLabels[hoveredIndex].element.style.fontSize = '14px';
          htmlLabels[hoveredIndex].element.style.color = '#6366f1';
        }
      } else {
        mountRef.current.style.cursor = 'default';
      }

      // Individual object animations
      skillObjects.forEach((obj, index) => {
        // Individual rotation
        obj.rotation.x += obj.userData.rotationSpeed;
        obj.rotation.y += obj.userData.rotationSpeed * 0.7;
        obj.rotation.z += obj.userData.rotationSpeed * 0.5;

        // Floating animation
        const floatAmount = 0.3;
        obj.position.copy(obj.userData.originalPosition);
        obj.position.y += Math.sin(time * 2 + obj.userData.floatPhase) * floatAmount;
        obj.position.x += Math.cos(time * 1.5 + obj.userData.floatPhase) * floatAmount * 0.5;
      });

      // Update label positions
      updateLabelPositions();

      renderer.render(scene, camera);
    };

    animate();

    // Handle window resize
    const handleResize = () => {
      if (!mountRef.current) return;
      
      camera.aspect = mountRef.current.clientWidth / mountRef.current.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('resize', handleResize);
      
      if (mountRef.current) {
        mountRef.current.removeEventListener('mousemove', onMouseMove);
        // Remove label container
        if (labelContainer && labelContainer.parentNode) {
          labelContainer.parentNode.removeChild(labelContainer);
        }
      }
      
      if (frameRef.current) {
        cancelAnimationFrame(frameRef.current);
      }
      
      if (mountRef.current && renderer.domElement) {
        mountRef.current.removeChild(renderer.domElement);
      }
      
      scene.traverse((object) => {
        if (object.geometry) object.geometry.dispose();
        if (object.material) object.material.dispose();
      });
      renderer.dispose();
    };
  }, []);

  return (
    <div 
      ref={mountRef} 
      className="w-full h-96 flex items-center justify-center bg-transparent relative"
      style={{ minHeight: '400px' }}
    />
  );
};

export default SkillsSphere;