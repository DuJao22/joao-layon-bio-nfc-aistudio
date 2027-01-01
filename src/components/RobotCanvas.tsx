import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { getScenePreset, prefersReducedMotion } from '../lib/gpu';
import { buildRobotCompanion } from '../three/buildRobot';
import {
  createCircuitChipTexture,
  createParticleGlowTexture,
} from '../three/proceduralTextures';

export interface SceneScrollState {
  /** Normalized scroll progress across the whole document (0..1) */
  progress: number;
  /** Pointer normalized coordinates (-1..1) */
  pointerX: number;
  pointerY: number;
  /** Timestamp (ms) of last user tap/click wave pulse */
  waveUntil: number;
}

interface RobotCanvasProps {
  scrollStateRef: React.MutableRefObject<SceneScrollState>;
}

interface RobotPose {
  x: number;
  y: number;
  z: number;
  rotY: number;
  rotX: number;
  rotZ: number;
  scale: number;
  leftArmX: number;
  leftArmZ: number;
  rightArmX: number;
  rightArmZ: number;
}

// Desktop & mobile chapter poses (0 = Hero, 1 = Lojas, 2 = Layon Work, 3 = Formações, 4 = Lab, 5 = Fechamento)
const DESKTOP_POSES: RobotPose[] = [
  { x: 1.55, y: 0.02, z: 0.35, rotY: -0.34, rotX: 0.04, rotZ: -0.04, scale: 1.02, leftArmX: -0.08, leftArmZ: -0.1, rightArmX: -0.22, rightArmZ: 0.16 },
  { x: -2.05, y: 0.25, z: -0.45, rotY: 0.42, rotX: 0.08, rotZ: 0.06, scale: 0.88, leftArmX: -0.18, leftArmZ: -0.18, rightArmX: -0.12, rightArmZ: 0.12 },
  { x: 2.05, y: 0.14, z: -0.25, rotY: -0.48, rotX: 0.05, rotZ: -0.05, scale: 0.92, leftArmX: -0.42, leftArmZ: -0.14, rightArmX: -0.42, rightArmZ: 0.14 },
  { x: -2.0, y: 0.05, z: -0.5, rotY: 0.38, rotX: 0.1, rotZ: 0.04, scale: 0.86, leftArmX: -0.28, leftArmZ: -0.22, rightArmX: -0.08, rightArmZ: 0.12 },
  { x: 1.95, y: 0.18, z: -0.4, rotY: -0.42, rotX: 0.02, rotZ: -0.07, scale: 0.88, leftArmX: -0.14, leftArmZ: -0.15, rightArmX: -0.36, rightArmZ: 0.26 },
  { x: 0.0, y: 0.55, z: -0.2, rotY: 0.0, rotX: 0.06, rotZ: 0.0, scale: 0.96, leftArmX: -0.35, leftArmZ: -0.28, rightArmX: -0.35, rightArmZ: 0.28 },
];

const MOBILE_POSES: RobotPose[] = [
  { x: 0.0, y: 1.02, z: -0.65, rotY: -0.12, rotX: 0.08, rotZ: 0.0, scale: 0.72, leftArmX: -0.1, leftArmZ: -0.14, rightArmX: -0.24, rightArmZ: 0.18 },
  { x: 0.92, y: 1.38, z: -1.4, rotY: -0.42, rotX: 0.08, rotZ: -0.05, scale: 0.54, leftArmX: -0.15, leftArmZ: -0.15, rightArmX: -0.2, rightArmZ: 0.2 },
  { x: -0.92, y: 1.34, z: -1.25, rotY: 0.44, rotX: 0.06, rotZ: 0.06, scale: 0.56, leftArmX: -0.36, leftArmZ: -0.16, rightArmX: -0.22, rightArmZ: 0.16 },
  { x: 0.92, y: 1.28, z: -1.45, rotY: -0.36, rotX: 0.1, rotZ: -0.04, scale: 0.52, leftArmX: -0.2, leftArmZ: -0.16, rightArmX: -0.18, rightArmZ: 0.18 },
  { x: -0.88, y: 1.35, z: -1.35, rotY: 0.36, rotX: 0.04, rotZ: 0.06, scale: 0.54, leftArmX: -0.15, leftArmZ: -0.12, rightArmX: -0.32, rightArmZ: 0.24 },
  { x: 0.0, y: 1.22, z: -0.75, rotY: 0.0, rotX: 0.08, rotZ: 0.0, scale: 0.68, leftArmX: -0.35, leftArmZ: -0.28, rightArmX: -0.35, rightArmZ: 0.28 },
];

// Reusable pose scratch object to avoid per-frame allocations
const _targetPose: RobotPose = {
  x: 0,
  y: 0,
  z: 0,
  rotY: 0,
  rotX: 0,
  rotZ: 0,
  scale: 1,
  leftArmX: 0,
  leftArmZ: 0,
  rightArmX: 0,
  rightArmZ: 0,
};

function samplePose(poses: RobotPose[], progress: number, out: RobotPose) {
  const clamped = Math.max(0, Math.min(1, progress));
  const scaled = clamped * (poses.length - 1);
  const idx = Math.min(poses.length - 2, Math.floor(scaled));
  const t = scaled - idx;
  // Smoothstep for gentle chapter arrivals
  const s = t * t * (3 - 2 * t);
  const a = poses[idx];
  const b = poses[idx + 1];

  out.x = a.x + (b.x - a.x) * s;
  out.y = a.y + (b.y - a.y) * s;
  out.z = a.z + (b.z - a.z) * s;
  out.rotY = a.rotY + (b.rotY - a.rotY) * s;
  out.rotX = a.rotX + (b.rotX - a.rotX) * s;
  out.rotZ = a.rotZ + (b.rotZ - a.rotZ) * s;
  out.scale = a.scale + (b.scale - a.scale) * s;
  out.leftArmX = a.leftArmX + (b.leftArmX - a.leftArmX) * s;
  out.leftArmZ = a.leftArmZ + (b.leftArmZ - a.leftArmZ) * s;
  out.rightArmX = a.rightArmX + (b.rightArmX - a.rightArmX) * s;
  out.rightArmZ = a.rightArmZ + (b.rightArmZ - a.rightArmZ) * s;
}

interface FloatingItem {
  mesh: THREE.Object3D;
  baseX: number;
  baseY: number;
  baseZ: number;
  speed: number;
  phase: number;
  depth: number;
  rotSpeedX: number;
  rotSpeedY: number;
}

export function RobotCanvas({ scrollStateRef }: RobotCanvasProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const preset = getScenePreset();
    const reduced = prefersReducedMotion();

    // Flag software WebGL so CSS skips heavy backdrop-filter over the WebGL canvas
    document.documentElement.dataset.gpu = preset.isSoftwareGl ? 'software' : 'hardware';

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: preset.antialias,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      // Graceful fallback if WebGL is unavailable: CSS aurora background stays visible
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(preset.pixelRatio);
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setClearColor(0x000000, 0);
    renderer.shadowMap.enabled = preset.shadows;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x070912, 0.065);

    const camera = new THREE.PerspectiveCamera(
      38,
      window.innerWidth / window.innerHeight,
      0.1,
      40
    );
    camera.position.set(0, 0.28, window.innerWidth < 768 ? 6.4 : 5.4);

    // Mandatory procedural studio environment map for crisp metallic & visor reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // Warm/cool 3-point lighting rig matching deep aurora palette
    const hemiLight = new THREE.HemisphereLight(0xa5b4fc, 0x1e1b4b, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 2.3);
    keyLight.position.set(4.5, 5.5, 5.0);
    if (preset.shadows) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.camera.near = 1;
      keyLight.shadow.camera.far = 16;
      const d = 4;
      keyLight.shadow.camera.left = -d;
      keyLight.shadow.camera.right = d;
      keyLight.shadow.camera.top = d;
      keyLight.shadow.camera.bottom = -d;
      keyLight.shadow.bias = -0.0005;
      keyLight.shadow.normalBias = 0.02;
    }
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight(0x22d3ee, 1.85);
    cyanRim.position.set(-4.5, 1.8, -2.5);
    scene.add(cyanRim);

    const violetRim = new THREE.PointLight(0xa78bfa, 2.2, 14, 1.5);
    violetRim.position.set(3.2, -1.2, 2.0);
    scene.add(violetRim);

    const amberBack = new THREE.PointLight(0xf59e0b, 1.4, 12, 1.6);
    amberBack.position.set(0.5, 2.8, -3.6);
    scene.add(amberBack);

    // --- Procedural companion robot ---
    const robot = buildRobotCompanion();
    scene.add(robot.root);

    const startPoses = preset.isMobile ? MOBILE_POSES : DESKTOP_POSES;
    samplePose(startPoses, scrollStateRef.current.progress, _targetPose);
    robot.root.position.set(_targetPose.x, _targetPose.y, _targetPose.z);
    robot.root.rotation.set(_targetPose.rotX, _targetPose.rotY, _targetPose.rotZ);
    robot.root.scale.setScalar(_targetPose.scale);

    // --- Floating Parallax Layer (Glass Orbs + Circuit Chips + Particles) ---
    const parallaxGroup = new THREE.Group();
    scene.add(parallaxGroup);

    const floatingItems: FloatingItem[] = [];
    const extraGeometries: THREE.BufferGeometry[] = [];
    const extraMaterials: THREE.Material[] = [];
    const extraTextures: THREE.Texture[] = [];

    // 1. Glass Orbs
    const orbGeo = new THREE.SphereGeometry(1, 24, 24);
    extraGeometries.push(orbGeo);

    const orbTintColors = [0x67e8f9, 0xc4b5fd, 0xfcd34d, 0x93c5fd, 0xa78bfa, 0x22d3ee];
    const orbPositions = preset.isMobile
      ? [
          { x: -1.65, y: 1.85, z: -2.2, s: 0.28, d: 0.5 },
          { x: 1.72, y: 0.65, z: -1.8, s: 0.22, d: 0.72 },
          { x: -1.35, y: -1.45, z: -1.5, s: 0.19, d: 0.65 },
          { x: 1.45, y: -1.8, z: -2.6, s: 0.34, d: 0.42 },
        ]
      : [
          { x: -3.1, y: 1.45, z: -1.8, s: 0.34, d: 0.52 },
          { x: 3.35, y: 1.15, z: -1.4, s: 0.24, d: 0.78 },
          { x: 0.15, y: 1.95, z: -2.7, s: 0.4, d: 0.38 },
          { x: -2.65, y: -1.35, z: -1.2, s: 0.21, d: 0.8 },
          { x: 2.95, y: -1.4, z: -2.1, s: 0.31, d: 0.58 },
          { x: -0.65, y: -1.85, z: -2.4, s: 0.18, d: 0.68 },
        ];

    orbPositions.slice(0, preset.orbCount).forEach((p, idx) => {
      const mat = new THREE.MeshPhysicalMaterial({
        color: orbTintColors[idx % orbTintColors.length],
        roughness: 0.08,
        metalness: 0.05,
        ior: 1.48,
        thickness: 1.2,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transmission: preset.isSoftwareGl ? 0 : 0.82,
        transparent: true,
        opacity: preset.isSoftwareGl ? 0.34 : 0.92,
        depthWrite: false,
      });
      extraMaterials.push(mat);

      const mesh = new THREE.Mesh(orbGeo, mat);
      mesh.position.set(p.x, p.y, p.z);
      mesh.scale.setScalar(p.s);
      mesh.renderOrder = 2;
      parallaxGroup.add(mesh);

      floatingItems.push({
        mesh,
        baseX: p.x,
        baseY: p.y,
        baseZ: p.z,
        speed: 0.55 + idx * 0.13,
        phase: idx * 1.4,
        depth: p.d,
        rotSpeedX: 0.12,
        rotSpeedY: 0.18,
      });
    });

    // 2. Circuit Chips (beveled slabs with procedural PCB CanvasTexture)
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const chipTexture = createCircuitChipTexture(maxAniso);
    extraTextures.push(chipTexture);

    const chipGeo = new THREE.BoxGeometry(0.56, 0.56, 0.06);
    extraGeometries.push(chipGeo);

    const chipFaceMat = new THREE.MeshStandardMaterial({
      map: chipTexture,
      roughness: 0.32,
      metalness: 0.55,
      emissive: 0x0e7490,
      emissiveIntensity: 0.16,
    });
    const chipEdgeMat = new THREE.MeshStandardMaterial({
      color: 0x2a334a,
      roughness: 0.35,
      metalness: 0.85,
    });
    extraMaterials.push(chipFaceMat, chipEdgeMat);

    const chipPositions = preset.isMobile
      ? [
          { x: 1.55, y: 1.9, z: -2.0, s: 0.72, d: 0.58 },
          { x: -1.52, y: 0.25, z: -1.7, s: 0.65, d: 0.72 },
          { x: 1.38, y: -0.95, z: -1.9, s: 0.6, d: 0.64 },
          { x: -1.25, y: -2.0, z: -2.5, s: 0.75, d: 0.45 },
        ]
      : [
          { x: 3.1, y: 1.75, z: -2.0, s: 0.86, d: 0.56 },
          { x: -3.25, y: 0.35, z: -1.7, s: 0.78, d: 0.72 },
          { x: 2.55, y: -0.55, z: -1.2, s: 0.62, d: 0.85 },
          { x: -1.85, y: 1.7, z: -2.5, s: 0.72, d: 0.48 },
          { x: 0.85, y: -1.55, z: -2.1, s: 0.68, d: 0.64 },
          { x: -3.1, y: -1.95, z: -2.8, s: 0.84, d: 0.42 },
          { x: 3.55, y: -1.6, z: -2.6, s: 0.76, d: 0.5 },
        ];

    chipPositions.slice(0, preset.chipCount).forEach((p, idx) => {
      const chip = new THREE.Mesh(chipGeo, [
        chipEdgeMat,
        chipEdgeMat,
        chipEdgeMat,
        chipEdgeMat,
        chipFaceMat,
        chipFaceMat,
      ]);
      chip.position.set(p.x, p.y, p.z);
      chip.scale.setScalar(p.s);
      chip.rotation.set(0.35 + idx * 0.25, -0.4 + idx * 0.3, idx * 0.4);
      parallaxGroup.add(chip);

      floatingItems.push({
        mesh: chip,
        baseX: p.x,
        baseY: p.y,
        baseZ: p.z,
        speed: 0.42 + idx * 0.09,
        phase: idx * 1.15 + 0.6,
        depth: p.d,
        rotSpeedX: 0.14 * (idx % 2 === 0 ? 1 : -1),
        rotSpeedY: 0.22 * (idx % 2 === 0 ? -1 : 1),
      });
    });

    // 3. Tech Particle Field (cyan, violet, and soft amber)
    const particleCount = preset.particleCount;
    const pPositions = new Float32Array(particleCount * 3);
    const pColors = new Float32Array(particleCount * 3);
    const palette = [
      new THREE.Color(0x22d3ee),
      new THREE.Color(0xa78bfa),
      new THREE.Color(0xfbbf24),
      new THREE.Color(0xe2e8f0),
    ];

    // Deterministic pseudo-random scatter for clean balanced framing
    let seed = 1337;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    const spreadX = preset.isMobile ? 5.6 : 10.5;
    const spreadY = preset.isMobile ? 7.6 : 6.4;

    for (let i = 0; i < particleCount; i++) {
      pPositions[i * 3] = (rand() - 0.5) * spreadX;
      pPositions[i * 3 + 1] = (rand() - 0.5) * spreadY;
      pPositions[i * 3 + 2] = -0.8 - rand() * 5.5;

      const c = palette[i % palette.length];
      pColors[i * 3] = c.r;
      pColors[i * 3 + 1] = c.g;
      pColors[i * 3 + 2] = c.b;
    }

    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));
    extraGeometries.push(pGeo);

    const pTex = createParticleGlowTexture();
    extraTextures.push(pTex);

    const pMat = new THREE.PointsMaterial({
      size: preset.isMobile ? 0.11 : 0.13,
      map: pTex,
      vertexColors: true,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    extraMaterials.push(pMat);

    const particles = new THREE.Points(pGeo, pMat);
    parallaxGroup.add(particles);

    if (!preset.isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    let disposed = false;
    let frameId = 0;
    let lastTime = performance.now();
    let elapsed = 0;
    let blinkTimer = 2.8;
    let smoothPointerX = 0;
    let smoothPointerY = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync?.(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      if (!sync) {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const poll = () => {
        if (disposed) {
          gl.deleteSync(sync);
          return;
        }
        const state = gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 6);
        } else {
          gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 6);
    }

    function updateScene(dt: number, now: number) {
      const state = scrollStateRef.current;
      const isMobile = window.innerWidth < 768;
      const poses = isMobile ? MOBILE_POSES : DESKTOP_POSES;

      samplePose(poses, state.progress, _targetPose);

      const lambda = reduced ? 100 : 4.6;

      // Smooth pointer tracking
      smoothPointerX = THREE.MathUtils.damp(smoothPointerX, state.pointerX, 5.2, dt);
      smoothPointerY = THREE.MathUtils.damp(smoothPointerY, state.pointerY, 5.2, dt);

      const bobY = reduced ? 0 : Math.sin(elapsed * 1.45) * 0.08;
      const swayZ = reduced ? 0 : Math.sin(elapsed * 0.9) * 0.025;

      // Robot root follows chapter pose + subtle pointer parallax
      robot.root.position.x = THREE.MathUtils.damp(
        robot.root.position.x,
        _targetPose.x + smoothPointerX * 0.16,
        lambda,
        dt
      );
      robot.root.position.y = THREE.MathUtils.damp(
        robot.root.position.y,
        _targetPose.y + bobY - smoothPointerY * 0.1,
        lambda,
        dt
      );
      robot.root.position.z = THREE.MathUtils.damp(
        robot.root.position.z,
        _targetPose.z,
        lambda,
        dt
      );

      robot.root.rotation.y = THREE.MathUtils.damp(
        robot.root.rotation.y,
        _targetPose.rotY + smoothPointerX * 0.24,
        lambda,
        dt
      );
      robot.root.rotation.x = THREE.MathUtils.damp(
        robot.root.rotation.x,
        _targetPose.rotX + smoothPointerY * 0.12,
        lambda,
        dt
      );
      robot.root.rotation.z = THREE.MathUtils.damp(
        robot.root.rotation.z,
        _targetPose.rotZ + swayZ,
        lambda,
        dt
      );

      const nextScale = THREE.MathUtils.damp(robot.root.scale.x, _targetPose.scale, lambda, dt);
      robot.root.scale.setScalar(nextScale);

      // Head tracks pointer smoothly
      robot.headGroup.rotation.y = THREE.MathUtils.damp(
        robot.headGroup.rotation.y,
        smoothPointerX * 0.36,
        6.5,
        dt
      );
      robot.headGroup.rotation.x = THREE.MathUtils.damp(
        robot.headGroup.rotation.x,
        smoothPointerY * 0.22,
        6.5,
        dt
      );

      // Eye pupils subtle shift inside visor
      robot.eyesGroup.position.x = THREE.MathUtils.damp(
        robot.eyesGroup.position.x,
        smoothPointerX * 0.045,
        9,
        dt
      );
      robot.eyesGroup.position.y = THREE.MathUtils.damp(
        robot.eyesGroup.position.y,
        -smoothPointerY * 0.035,
        9,
        dt
      );

      // Friendly eye blink
      if (!reduced) {
        blinkTimer -= dt;
        if (blinkTimer < -0.14) {
          blinkTimer = 3.2 + (Math.sin(elapsed * 1.7) * 0.8 + 0.8);
        }
        const blinkScaleY = blinkTimer < 0 && blinkTimer > -0.14 ? 0.14 : 1.0;
        robot.leftEye.scale.y = THREE.MathUtils.damp(robot.leftEye.scale.y, blinkScaleY, 28, dt);
        robot.rightEye.scale.y = THREE.MathUtils.damp(robot.rightEye.scale.y, blinkScaleY, 28, dt);
      }

      // Interactive tap/click wave gesture
      const isWaving = now < state.waveUntil && !reduced;
      const waveSwing = isWaving ? Math.sin(elapsed * 13) * 0.36 : 0;
      const targetRightArmX = isWaving ? -1.45 : _targetPose.rightArmX;
      const targetRightArmZ = isWaving ? 0.65 + waveSwing : _targetPose.rightArmZ;

      robot.leftArm.rotation.x = THREE.MathUtils.damp(
        robot.leftArm.rotation.x,
        _targetPose.leftArmX + (reduced ? 0 : Math.sin(elapsed * 1.2) * 0.06),
        6,
        dt
      );
      robot.leftArm.rotation.z = THREE.MathUtils.damp(
        robot.leftArm.rotation.z,
        _targetPose.leftArmZ,
        6,
        dt
      );
      robot.rightArm.rotation.x = THREE.MathUtils.damp(
        robot.rightArm.rotation.x,
        targetRightArmX + (reduced ? 0 : Math.cos(elapsed * 1.2) * 0.06),
        isWaving ? 11 : 6,
        dt
      );
      robot.rightArm.rotation.z = THREE.MathUtils.damp(
        robot.rightArm.rotation.z,
        targetRightArmZ,
        isWaving ? 11 : 6,
        dt
      );

      // Antenna gentle sway + chest/hover ring energy
      if (!reduced) {
        robot.antennaPivot.rotation.z = -0.18 + Math.sin(elapsed * 2.1) * 0.07 - smoothPointerX * 0.1;
        robot.chestRing.rotation.z += dt * 0.6;
        robot.hoverRing.scale.setScalar(1 + Math.sin(elapsed * 2.8) * 0.05);
        robot.eyeMat.emissiveIntensity = isWaving ? 2.6 : 1.95 + Math.sin(elapsed * 2.2) * 0.2;
        robot.antennaTipMat.emissiveIntensity = 1.45 + Math.sin(elapsed * 3.1) * 0.35;
      }

      // Floating orbs & circuit chips parallax + gentle scroll shift
      const scrollOffset = (state.progress - 0.5) * 1.4;
      for (let i = 0; i < floatingItems.length; i++) {
        const item = floatingItems[i];
        const floatY = reduced ? 0 : Math.sin(elapsed * item.speed + item.phase) * 0.14;
        const targetX = item.baseX - smoothPointerX * 0.32 * item.depth;
        const targetY = item.baseY + floatY + smoothPointerY * 0.22 * item.depth + scrollOffset * (item.depth - 0.45);
        item.mesh.position.x = THREE.MathUtils.damp(item.mesh.position.x, targetX, 3.8, dt);
        item.mesh.position.y = THREE.MathUtils.damp(item.mesh.position.y, targetY, 3.8, dt);
        if (!reduced) {
          item.mesh.rotation.x += dt * item.rotSpeedX;
          item.mesh.rotation.y += dt * item.rotSpeedY;
        }
      }

      // Particle field gentle drift & parallax
      particles.position.x = THREE.MathUtils.damp(
        particles.position.x,
        -smoothPointerX * 0.4,
        3.0,
        dt
      );
      particles.position.y = THREE.MathUtils.damp(
        particles.position.y,
        smoothPointerY * 0.28 + scrollOffset * 0.6,
        3.0,
        dt
      );
      if (!reduced) {
        particles.rotation.z = elapsed * 0.014;
      }
    }

    function renderFrame() {
      renderer.render(scene, camera);
    }

    function tick() {
      if (disposed) return;
      const now = performance.now();
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      updateScene(dt, now);
      renderFrame();

      if (preset.isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    // If reduced motion is active, draw a crisp static scene and re-render only on resize
    if (reduced) {
      updateScene(0.016, performance.now());
      renderFrame();
    } else if (preset.isSoftwareGl) {
      tick();
    } else {
      frameId = requestAnimationFrame(tick);
    }

    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.position.z = w < 768 ? 6.4 : 5.4;
      camera.updateProjectionMatrix();
      const nextPreset = getScenePreset();
      renderer.setPixelRatio(nextPreset.pixelRatio);
      renderer.setSize(w, h);
      if (reduced) {
        updateScene(0.016, performance.now());
        renderFrame();
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', handleResize);
      robot.dispose();
      extraGeometries.forEach((g) => g.dispose());
      extraMaterials.forEach((m) => m.dispose());
      extraTextures.forEach((t) => t.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [scrollStateRef]);

  return (
    <div
      ref={mountRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    />
  );
}
