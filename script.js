import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const canvas = document.querySelector('canvas.webgl');

/**
 * Galaxy generation settings.
 * Tweak these values to reshape the spiral arms and colour gradient.
 */
const galaxySettings = {
    count: 100000,
    size: 0.01,
    radius: 2.15,
    branches: 3,
    spin: 3,
    randomness: 5,
    randomnessPower: 4,
    insideColor: '#ff6030',
    outsideColor: '#0949f0'
};

/**
 * Procedurally builds a spiral galaxy from a single point cloud.
 * Every particle is positioned on a rotating branch, then jittered
 * by a weighted random offset so the arms fade naturally.
 */
class Galaxy {
    constructor(config) {
        this.config = config;
        this.points = null;
    }

    build() {
        this.dispose();

        const {
            count,
            size,
            radius,
            branches,
            spin,
            randomness,
            randomnessPower,
            insideColor,
            outsideColor
        } = this.config;

        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(count * 3);
        const colors = new Float32Array(count * 3);

        const inner = new THREE.Color(insideColor);
        const outer = new THREE.Color(outsideColor);

        for (let i = 0; i < count; i++) {
            const stride = i * 3;

            const particleRadius = Math.pow(Math.random() * randomness, Math.random() * radius);
            const spinAngle = particleRadius * spin;
            const branchAngle = ((i % branches) / branches) * Math.PI * 2;

            const direction = Math.random() < 0.5 ? -1 : 1;
            const scatterX = Math.pow(Math.random(), randomnessPower) * direction;
            const scatterY = Math.pow(Math.random(), randomnessPower) * direction;
            const scatterZ = Math.pow(Math.random(), randomnessPower) * direction;

            positions[stride] = Math.cos(branchAngle + spinAngle) * particleRadius + scatterX;
            positions[stride + 1] = scatterY;
            positions[stride + 2] = Math.sin(branchAngle + spinAngle) * particleRadius + scatterZ;

            const mixed = inner.clone().lerp(outer, Math.random() * particleRadius / radius);

            colors[stride] = mixed.r;
            colors[stride + 1] = mixed.g;
            colors[stride + 2] = mixed.b;
        }

        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: size,
            sizeAttenuation: true,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
            vertexColors: true
        });

        this.points = new THREE.Points(geometry, material);
    }

    dispose() {
        if (!this.points) {
            return;
        }

        this.points.geometry.dispose();
        this.points.material.dispose();
        this.points.parent.remove(this.points);
        this.points = null;
    }
}

/**
 * Core render pipeline
 */
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.set(3, 3, 3);

const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;

const galaxy = new Galaxy(galaxySettings);
galaxy.build();
scene.add(galaxy.points);

/**
 * Keep the viewport in sync with window resizing
 */
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/**
 * Animation loop - slowly orbits the camera around the galaxy
 */
const clock = new THREE.Clock();

const animate = () => {
    const elapsed = clock.getElapsedTime();

    camera.position.x = Math.cos(elapsed * 0.05);
    camera.position.z = Math.sin(elapsed * 0.05);
    camera.lookAt(0, 0, 0);

    controls.update();
    renderer.render(scene, camera);

    requestAnimationFrame(animate);
};

animate();
