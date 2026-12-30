import { useEffect, useRef } from "react";
import * as THREE from "three";

const LogoScene = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) return;

    console.log("LogoScene component mounted");

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(
      75,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );

    camera.position.z = 5;

    // Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });

    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, 2)
    );

    renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    container.appendChild(renderer.domElement);

    // Geometry
    const geometry = new THREE.PlaneGeometry(3,3);

    // Material
    const material = new THREE.MeshBasicMaterial({
      transparent: true,
      side: THREE.DoubleSide,
    });

    // Mesh
    const logo = new THREE.Mesh(geometry, material);

    // Load texture
    const texture = new THREE.TextureLoader().load(
      "/logo.png",

      (loadedTexture) => {
        console.log("Logo loaded successfully");

        loadedTexture.colorSpace = THREE.SRGBColorSpace;

        material.map = loadedTexture;
        material.needsUpdate = true;

        const { width, height } = loadedTexture.image;

        logo.scale.set(width / height, 1, 1);

        scene.add(logo);
      },

      undefined,

      (error) => {
        console.error("Failed to load logo.png", error);
      }
    );

    // Animation
renderer.setAnimationLoop(() => {
  logo.rotation.x += 0.005;
  logo.rotation.y += 0.01;
  logo.rotation.z += 0.005;

  renderer.render(scene, camera);
});
  


// Animation
renderer.setAnimationLoop(() => {
  logo.rotation.x += 0.005;
  logo.rotation.y += 0.01;
  logo.rotation.z += 0.005;

  renderer.render(scene, camera);
});

// Responsive canvas
const observer = new ResizeObserver(() => {
  const width = container.clientWidth;
  const height = container.clientHeight;

  if (!width || !height) return;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
});

observer.observe(container);

    // Cleanup
    return () => {
      observer.disconnect();
      renderer.setAnimationLoop(null);

      texture.dispose();
      geometry.dispose();
      material.dispose();
      renderer.dispose();

      renderer.domElement.remove();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="w-full h-[350px]"
    />
  );
};

export default LogoScene;