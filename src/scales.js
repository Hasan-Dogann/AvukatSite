import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
export function mountScales(host, onReady) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "low-power",
    });
  } catch {
    return () => {};
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute("aria-hidden", "true");
  const scene = new THREE.Scene(),
    camera = new THREE.PerspectiveCamera(33, 1, 0.1, 100);
  camera.position.set(0, 2.5, 12.7);
  camera.lookAt(0, 2.2, 0);
  const pmrem = new THREE.PMREMGenerator(renderer);
  const room = new RoomEnvironment();
  const env = pmrem.fromScene(room, 0.04);
  scene.environment = env.texture;
  room.dispose();
  pmrem.dispose();
  scene.add(new THREE.AmbientLight(0xf5e2c8, 1.1));
  const key = new THREE.DirectionalLight(0xffe3ac, 5);
  key.position.set(-3, 6, 5);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x8ca9cf, 3);
  rim.position.set(4, 4, -3);
  scene.add(rim);
  const gold = new THREE.MeshStandardMaterial({
    color: 0xb58a45,
    metalness: 0.93,
    roughness: 0.23,
  });
  const paleGold = new THREE.MeshStandardMaterial({
    color: 0xddb977,
    metalness: 0.88,
    roughness: 0.29,
  });
  const stone = new THREE.MeshStandardMaterial({
    color: 0x1c2c36,
    metalness: 0.3,
    roughness: 0.4,
  });
  const model = new THREE.Group();
  model.position.y = -0.12;
  model.rotation.y = -0.28;
  scene.add(model);
  function mesh(geometry, material, parent = model) {
    const m = new THREE.Mesh(geometry, material);
    parent.add(m);
    return m;
  }
  function lathe(points, mat = gold, parent = model) {
    return mesh(
      new THREE.LatheGeometry(
        points.map((p) => new THREE.Vector2(...p)),
        64,
      ),
      mat,
      parent,
    );
  }
  function rod(a, b, r = 0.018, mat = gold, parent = model) {
    const from = new THREE.Vector3(...a),
      to = new THREE.Vector3(...b),
      delta = to.clone().sub(from);
    const m = mesh(
      new THREE.CylinderGeometry(r, r, delta.length(), 12),
      mat,
      parent,
    );
    m.position.copy(from.add(to).multiplyScalar(0.5));
    m.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      delta.normalize(),
    );
    return m;
  }
  lathe(
    [
      [0, 0.02],
      [1.28, 0.02],
      [1.3, 0.1],
      [1.3, 0.22],
      [1.2, 0.3],
      [1.12, 0.33],
      [0, 0.33],
    ],
    stone,
  );
  lathe(
    [
      [0, 0.33],
      [1.12, 0.33],
      [1.12, 0.39],
      [0.98, 0.42],
      [0.98, 0.46],
      [0, 0.46],
    ],
    gold,
  );
  lathe(
    [
      [0, 0.46],
      [0.73, 0.46],
      [0.73, 0.53],
      [0.58, 0.6],
      [0.52, 0.64],
      [0.48, 0.72],
      [0.36, 0.75],
      [0.29, 0.9],
      [0.2, 1.05],
      [0.17, 1.3],
      [0.13, 1.34],
      [0.13, 3.7],
      [0.22, 3.74],
      [0.22, 3.82],
      [0.14, 3.89],
      [0.12, 4.15],
      [0, 4.18],
    ],
    gold,
  );
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    rod(
      [0.135 * Math.cos(a), 1.32, 0.135 * Math.sin(a)],
      [0.135 * Math.cos(a), 3.66, 0.135 * Math.sin(a)],
      0.009,
      paleGold,
    );
  }
  const finial = mesh(new THREE.SphereGeometry(0.17, 24, 24), paleGold);
  finial.position.y = 4.22;
  lathe(
    [
      [0, 4.36],
      [0.08, 4.37],
      [0.03, 4.58],
      [0, 4.62],
    ],
    gold,
  );
  const beam = new THREE.Group();
  beam.position.y = 3.85;
  model.add(beam);
  const beamShape = new THREE.Shape();
  beamShape.moveTo(-1.85, -0.1);
  beamShape.quadraticCurveTo(-1.15, 0.03, 0, 0.12);
  beamShape.quadraticCurveTo(1.15, 0.03, 1.85, -0.1);
  beamShape.lineTo(1.85, 0.02);
  beamShape.quadraticCurveTo(0.8, 0.32, 0, 0.26);
  beamShape.quadraticCurveTo(-0.8, 0.32, -1.85, 0.02);
  beamShape.closePath();
  const beamMesh = mesh(
    new THREE.ExtrudeGeometry(beamShape, {
      depth: 0.11,
      bevelEnabled: true,
      bevelSize: 0.02,
      bevelThickness: 0.02,
      bevelSegments: 3,
      steps: 1,
    }),
    gold,
    beam,
  );
  beamMesh.position.z = -0.055;
  for (const x of [-1.77, 1.77]) {
    const ring = mesh(
      new THREE.TorusGeometry(0.085, 0.015, 8, 32),
      paleGold,
      beam,
    );
    ring.position.set(x, -0.1, 0);
    const pan = new THREE.Group();
    pan.position.set(x, -1.65, 0);
    beam.add(pan);
    const radius = 0.67;
    for (let i = 0; i < 3; i++) {
      const angle = (i * 2 * Math.PI) / 3 - Math.PI / 2;
      rod(
        [0, 1.55, 0],
        [radius * Math.cos(angle), 0, radius * Math.sin(angle)],
        0.012,
        paleGold,
        pan,
      );
    }
    lathe(
      [
        [0, -0.34],
        [0.12, -0.33],
        [0.33, -0.29],
        [0.52, -0.17],
        [0.68, 0],
        [0.7, 0.03],
        [0.7, 0.07],
        [0.66, 0.065],
        [0.5, -0.12],
        [0.31, -0.24],
        [0.1, -0.28],
        [0, -0.28],
      ],
      gold,
      pan,
    );
    const edge = mesh(
      new THREE.TorusGeometry(0.685, 0.025, 10, 64),
      paleGold,
      pan,
    );
    edge.rotation.x = Math.PI / 2;
    edge.position.y = 0.04;
  }
  const pivot = mesh(new THREE.SphereGeometry(0.15, 24, 24), paleGold);
  pivot.position.set(0, 3.96, 0.11);
  let pointerX = 0,
    pointerY = 0,
    visible = true,
    frame,
    stopped = false;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const fine = window.matchMedia("(pointer:fine)");
  const move = (e) => {
    if (!fine.matches || reduced.matches) return;
    const rect = host.getBoundingClientRect();
    pointerX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.5;
    pointerY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.12;
  };
  const leave = () => {
    pointerX = pointerY = 0;
  };
  host.addEventListener("pointermove", move);
  host.addEventListener("pointerleave", leave);
  const resize = new ResizeObserver(() => {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  });
  resize.observe(host);
  const vis = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
  });
  vis.observe(host);
  const start = performance.now();
  function draw() {
    if (stopped) return;
    frame = requestAnimationFrame(draw);
    if (!visible || document.hidden) return;
    const t = (performance.now() - start) / 1000;
    model.rotation.y += (-0.28 + pointerX - model.rotation.y) * 0.04;
    model.rotation.x += (pointerY - model.rotation.x) * 0.04;
    beam.rotation.z = reduced.matches ? 0 : Math.sin(t * 0.75) * 0.027;
    renderer.render(scene, camera);
  }
  draw();
  onReady();
  return () => {
    stopped = true;
    cancelAnimationFrame(frame);
    resize.disconnect();
    vis.disconnect();
    host.removeEventListener("pointermove", move);
    host.removeEventListener("pointerleave", leave);
    scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
    });
    [gold, paleGold, stone].forEach((m) => m.dispose());
    env.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
