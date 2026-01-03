import * as THREE from "https://cdn.skypack.dev/three@0.152.2";

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, 0.1, 100);
camera.position.z = 3;

const renderer = new THREE.WebGLRenderer({
    canvas: document.querySelector("#bg"),
    alpha: true,
});
renderer.setSize(innerWidth, innerHeight);

const geometry = new THREE.IcosahedronGeometry(1, 2);
const material = new THREE.MeshStandardMaterial({
    color: 0xff5c40,
    wireframe: true,
});

const orb = new THREE.Mesh(geometry, material);
scene.add(orb);

const light = new THREE.PointLight(0xff5c40, 2);
light.position.set(2, 2, 2);
scene.add(light);

function animate() {
    orb.rotation.x += 0.003;
    orb.rotation.y += 0.004;
    renderer.render(scene, camera);
    requestAnimationFrame(animate);
}
animate();
