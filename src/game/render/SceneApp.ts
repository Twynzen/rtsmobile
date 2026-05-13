import * as THREE from 'three';

export type SceneApp = {
  render: () => void;
  resize: () => void;
};

export function createScene(root: HTMLElement): SceneApp {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color('#10151f');

  const camera = new THREE.OrthographicCamera(-20, 20, 20, -20, 0.1, 100);
  camera.position.set(16, 25, 16);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  root.appendChild(renderer.domElement);

  const light = new THREE.DirectionalLight('#ffffff', 1.2);
  light.position.set(10, 20, 8);
  scene.add(light);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(96, 96),
    new THREE.MeshStandardMaterial({ color: '#24323d' })
  );
  ground.rotation.x = -Math.PI / 2;
  scene.add(ground);

  const core = new THREE.Mesh(new THREE.CylinderGeometry(1.6, 1.8, 2.5, 8), new THREE.MeshStandardMaterial({ color: '#f8b400' }));
  core.position.set(-16, 1.25, -16);
  scene.add(core);

  const enemyCore = core.clone();
  enemyCore.position.set(16, 1.25, 16);
  scene.add(enemyCore);

  const resize = (): void => {
    const w = root.clientWidth;
    const h = root.clientHeight;
    renderer.setSize(w, h);
    const frustum = 24;
    const aspect = w / Math.max(1, h);
    camera.left = -frustum * aspect;
    camera.right = frustum * aspect;
    camera.top = frustum;
    camera.bottom = -frustum;
    camera.updateProjectionMatrix();
  };

  resize();
  window.addEventListener('resize', resize);

  return { render: () => renderer.render(scene, camera), resize };
}
