import * as THREE from "https://cdnjs.cloudflare.com/ajax/libs/three.js/0.152.0/three.module.js";

/* --------------------------------
   THREE
-------------------------------- */

const canvas = document.querySelector("#bg");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
    60,
    innerWidth / innerHeight,
    0.1,
    100,
);

camera.position.z = 3;

const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
});

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

renderer.setSize(innerWidth, innerHeight);

/* --------------------------------
   ORB
-------------------------------- */

const geometry = new THREE.IcosahedronGeometry(1, 3);

const material = new THREE.MeshStandardMaterial({
    color: 0xff5c40,
    wireframe: true,
    transparent: true,
    opacity: 0.72,
    roughness: 0.4,
    metalness: 0.4,
});

const orb = new THREE.Mesh(geometry, material);

scene.add(orb);

/* --------------------------------
   INNER ORB
-------------------------------- */

const innerGeometry = new THREE.IcosahedronGeometry(0.82, 2);

const innerMaterial = new THREE.MeshBasicMaterial({
    color: 0xff5c40,
    wireframe: true,
    transparent: true,
    opacity: 0.07,
});

const innerOrb = new THREE.Mesh(innerGeometry, innerMaterial);

scene.add(innerOrb);

/* --------------------------------
   LIGHT
-------------------------------- */

const pointLight = new THREE.PointLight(0xff5c40, 5, 10);

pointLight.position.set(2, 2, 3);

scene.add(pointLight);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.15);

scene.add(ambientLight);

/* --------------------------------
   PARTICLES
-------------------------------- */

const particleCount = 900;

const positions = new Float32Array(particleCount * 3);

for (let i = 0; i < particleCount; i++) {
    const radius = 2.5 + Math.random() * 4;

    const theta = Math.random() * Math.PI * 2;

    const phi = Math.acos(2 * Math.random() - 1);

    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);

    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);

    positions[i * 3 + 2] = radius * Math.cos(phi);
}

const particleGeometry = new THREE.BufferGeometry();

particleGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(positions, 3),
);

const particleMaterial = new THREE.PointsMaterial({
    color: 0xff5c40,
    size: 0.012,
    transparent: true,
    opacity: 0.45,
    depthWrite: false,
});

const particles = new THREE.Points(particleGeometry, particleMaterial);

scene.add(particles);

/* --------------------------------
   MOUSE
-------------------------------- */

const mouse = {
    x: 0,
    y: 0,
};

window.addEventListener(
    "pointermove",
    (event) => {
        mouse.x = event.clientX / innerWidth - 0.5;

        mouse.y = event.clientY / innerHeight - 0.5;
    },
    { passive: true },
);

/* --------------------------------
   GSAP INTRO
-------------------------------- */

gsap.set(".hero-content", {
    opacity: 0,
    y: 80,
});

gsap.set(".hero-eyebrow", {
    opacity: 0,
    y: 20,
});

gsap.set("h1 span", {
    opacity: 0,
    y: 100,
    rotateX: -45,
    transformOrigin: "0% 100%",
});

gsap.set(".hero-description", {
    opacity: 0,
    y: 30,
});

gsap.set(".hero-link", {
    opacity: 0,
    y: 20,
});

gsap.set(".header", {
    opacity: 0,
    y: -50,
    scale: 2,
});

gsap.set(".hero-footer", {
    opacity: 0,
    y: 20,
});

/* --------------------------------
   ORB INITIAL STATE
-------------------------------- */

orb.scale.set(0.15, 0.15, 0.15);

innerOrb.scale.set(0.15, 0.15, 0.15);

orb.position.x = 2.5;
orb.rotation.x = 1.5;
orb.rotation.y = -1;

innerOrb.position.x = 2.5;

/* --------------------------------
   INTRO TIMELINE
-------------------------------- */

const intro = gsap.timeline({
    defaults: {
        ease: "power4.out",
    },
});

intro
    .to(".header", {
        opacity: 1,
        y: 0,
        scale: 1,
        duration: 1,
    })

    .to(
        orb.scale,
        {
            x: 1,
            y: 1,
            z: 1,
            duration: 2.2,
            ease: "expo.out",
        },
        "-=0.6",
    )

    .to(
        innerOrb.scale,
        {
            x: 1,
            y: 1,
            z: 1,
            duration: 2.4,
            ease: "expo.out",
        },
        "<",
    )

    .to(
        orb.position,
        {
            x: 1.15,
            duration: 2,
            ease: "power3.out",
        },
        "<",
    )

    .to(
        innerOrb.position,
        {
            x: 1.15,
            duration: 2,
            ease: "power3.out",
        },
        "<",
    )

    .to(
        ".hero-content",
        {
            opacity: 1,
            y: 0,
            duration: 1.2,
        },
        "-=1.5",
    )

    .to(
        ".hero-eyebrow",
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
        },
        "-=0.8",
    )

    .to(
        "h1 span",
        {
            opacity: 1,
            y: 0,
            rotateX: 0,
            duration: 1.3,
            stagger: 0.12,
            ease: "expo.out",
        },
        "-=0.5",
    )

    .to(
        ".hero-description",
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
        },
        "-=0.7",
    )

    .to(
        ".hero-link",
        {
            opacity: 1,
            y: 0,
            duration: 0.7,
        },
        "-=0.5",
    )

    .to(
        ".hero-footer",
        {
            opacity: 1,
            y: 0,
            duration: 0.8,
        },
        "-=0.5",
    );

/* --------------------------------
   FLOATING MOTION
-------------------------------- */

gsap.to(orb.rotation, {
    z: "+=" + Math.PI * 2,
    duration: 25,
    repeat: -1,
    ease: "none",
});

gsap.to(innerOrb.rotation, {
    z: "-=" + Math.PI * 2,
    duration: 18,
    repeat: -1,
    ease: "none",
});

gsap.to(orb.position, {
    y: 0.12,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
});

gsap.to(innerOrb.position, {
    y: 0.12,
    duration: 3.5,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
});

gsap.to(particles.rotation, {
    y: Math.PI * 2,
    duration: 60,
    repeat: -1,
    ease: "none",
});

/* --------------------------------
   RENDER LOOP
-------------------------------- */

function animate() {
    requestAnimationFrame(animate);

    /* mouse parallax */

    orb.rotation.x += (mouse.y * 0.35 - orb.rotation.x) * 0.015;

    orb.rotation.y += (mouse.x * 0.5 - orb.rotation.y) * 0.015;

    innerOrb.rotation.x += (mouse.y * 0.2 - innerOrb.rotation.x) * 0.01;

    innerOrb.rotation.y += (mouse.x * 0.25 - innerOrb.rotation.y) * 0.01;

    /* camera movement */

    camera.position.x += (mouse.x * 0.12 - camera.position.x) * 0.025;

    camera.position.y += (-mouse.y * 0.08 - camera.position.y) * 0.025;

    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
}

animate();

/* --------------------------------
   RESIZE
-------------------------------- */

window.addEventListener("resize", () => {
    camera.aspect = innerWidth / innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(innerWidth, innerHeight);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});
