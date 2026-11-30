// Small 3D viewer for the .stl files on a detail page (uses three.js).
import * as THREE from "three";
import { STLLoader } from "three/addons/loaders/STLLoader.js";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const { viewer, tabs } = window.__MODEL_VIEWER__;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xeef5e6);
const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 5000);
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
viewer.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xffffff, 0x9fb894, 1.4));
const sun = new THREE.DirectionalLight(0xffffff, 1.4);
sun.position.set(1, 2, 1.5);
scene.add(sun);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.autoRotate = true;
controls.autoRotateSpeed = 1.2;
controls.enableZoom = false;

const material = new THREE.MeshStandardMaterial({ color: 0x2f3a2c, roughness: 0.75, metalness: 0.05 });
const loader = new STLLoader();
let mesh = null;

function size() {
  const w = viewer.clientWidth;
  const h = Math.round(w * 0.6);
  renderer.setSize(w, h);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}

function load(src) {
  loader.load(src, (geometry) => {
    if (mesh) { scene.remove(mesh); mesh.geometry.dispose(); }
    geometry.center();
    geometry.computeVertexNormals();
    mesh = new THREE.Mesh(geometry, material);
    mesh.rotation.x = -Math.PI / 2;
    scene.add(mesh);
    geometry.computeBoundingSphere();
    const r = geometry.boundingSphere.radius;
    camera.position.set(r * 1.6, r * 1.2, r * 1.9);
    controls.target.set(0, 0, 0);
    controls.update();
  });
}

tabs.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  tabs.querySelectorAll("button").forEach((x) => x.classList.toggle("active", x === b));
  load(b.dataset.src);
});

window.addEventListener("resize", size);
size();
load(tabs.querySelector("button").dataset.src);

(function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
})();
