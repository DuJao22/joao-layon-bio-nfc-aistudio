import * as THREE from 'three';
import { createHoverAuraTexture } from './proceduralTextures';

export interface RobotRig {
  root: THREE.Group;
  bodyGroup: THREE.Group;
  headGroup: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  eyesGroup: THREE.Group;
  leftEye: THREE.Mesh;
  rightEye: THREE.Mesh;
  antennaPivot: THREE.Group;
  antennaTipMat: THREE.MeshStandardMaterial;
  chestRing: THREE.Mesh;
  hoverRing: THREE.Mesh;
  hoverAura: THREE.Mesh;
  eyeMat: THREE.MeshStandardMaterial;
  dispose: () => void;
}

function createRoundedRectShape(width: number, height: number, radius: number): THREE.Shape {
  const shape = new THREE.Shape();
  const x = -width / 2;
  const y = -height / 2;
  shape.moveTo(x + radius, y);
  shape.lineTo(x + width - radius, y);
  shape.quadraticCurveTo(x + width, y, x + width, y + radius);
  shape.lineTo(x + width, y + height - radius);
  shape.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  shape.lineTo(x + radius, y + height);
  shape.quadraticCurveTo(x, y + height, x, y + height - radius);
  shape.lineTo(x, y + radius);
  shape.quadraticCurveTo(x, y, x + radius, y);
  return shape;
}

/**
 * Builds a sleek multi-part procedural companion robot:
 * satin white ceramic shell, brushed dark graphite joints, curved obsidian visor,
 * glowing cyan eyes, flexible antenna, articulated arms, chest core ring, and hover halo.
 */
export function buildRobotCompanion(): RobotRig {
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const textures: THREE.Texture[] = [];

  const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
    geometries.push(g);
    return g;
  };
  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // --- PBR Materials (deliberate roughness & metalness contrast) ---
  const whiteCeramic = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xf1f4fa,
      roughness: 0.24,
      metalness: 0.06,
      clearcoat: 0.72,
      clearcoatRoughness: 0.16,
    })
  );

  const softPearl = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xdbe2ef,
      roughness: 0.36,
      metalness: 0.14,
    })
  );

  const brushedGraphite = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1c2233,
      roughness: 0.48,
      metalness: 0.78,
    })
  );

  const darkJoint = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x121622,
      roughness: 0.56,
      metalness: 0.65,
    })
  );

  const visorGlass = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0x060a14,
      roughness: 0.07,
      metalness: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.05,
    })
  );

  const cyanGlow = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x67e8f9,
      emissive: 0x22d3ee,
      emissiveIntensity: 2.1,
      roughness: 0.15,
      metalness: 0.1,
    })
  );

  const violetTrim = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xc4b5fd,
      emissive: 0x8b5cf6,
      emissiveIntensity: 1.35,
      roughness: 0.2,
      metalness: 0.35,
    })
  );

  const amberNode = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xfcd34d,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.6,
      roughness: 0.2,
      metalness: 0.3,
    })
  );

  const root = new THREE.Group();
  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  // --- Torso (Sculpted Lathe hull + dark graphite chassis accents) ---
  const torsoProfile = [
    new THREE.Vector2(0.01, -0.78),
    new THREE.Vector2(0.28, -0.74),
    new THREE.Vector2(0.45, -0.58),
    new THREE.Vector2(0.56, -0.25),
    new THREE.Vector2(0.62, 0.14),
    new THREE.Vector2(0.55, 0.44),
    new THREE.Vector2(0.36, 0.56),
    new THREE.Vector2(0.01, 0.58),
  ];
  const torsoGeo = trackGeo(new THREE.LatheGeometry(torsoProfile, 40));
  const torsoMesh = new THREE.Mesh(torsoGeo, whiteCeramic);
  torsoMesh.position.y = -0.18;
  torsoMesh.scale.set(1.04, 1, 0.88);
  torsoMesh.castShadow = true;
  torsoMesh.receiveShadow = true;
  bodyGroup.add(torsoMesh);

  // Chest recess bezel
  const chestBezelGeo = trackGeo(new THREE.CylinderGeometry(0.26, 0.29, 0.08, 32));
  chestBezelGeo.rotateX(Math.PI / 2);
  const chestBezel = new THREE.Mesh(chestBezelGeo, brushedGraphite);
  chestBezel.position.set(0, 0.0, 0.47);
  bodyGroup.add(chestBezel);

  // Rotating chest core ring (violet + cyan accent)
  const chestRingGeo = trackGeo(new THREE.TorusGeometry(0.18, 0.024, 14, 36));
  const chestRing = new THREE.Mesh(chestRingGeo, cyanGlow);
  chestRing.position.set(0, 0.0, 0.515);
  bodyGroup.add(chestRing);

  const chestInnerGeo = trackGeo(new THREE.SphereGeometry(0.095, 24, 24));
  const chestInner = new THREE.Mesh(chestInnerGeo, violetTrim);
  chestInner.scale.set(1, 1, 0.55);
  chestInner.position.set(0, 0.0, 0.51);
  bodyGroup.add(chestInner);

  // Waist graphite band
  const waistGeo = trackGeo(new THREE.TorusGeometry(0.49, 0.048, 16, 40));
  waistGeo.rotateX(Math.PI / 2);
  const waistBand = new THREE.Mesh(waistGeo, brushedGraphite);
  waistBand.scale.set(1.04, 0.88, 1);
  waistBand.position.y = -0.46;
  bodyGroup.add(waistBand);

  // Shoulder collar yoke
  const collarGeo = trackGeo(new THREE.TorusGeometry(0.32, 0.055, 16, 36));
  collarGeo.rotateX(Math.PI / 2);
  const collar = new THREE.Mesh(collarGeo, darkJoint);
  collar.position.y = 0.42;
  bodyGroup.add(collar);

  const collarAccentGeo = trackGeo(new THREE.TorusGeometry(0.34, 0.012, 10, 36));
  collarAccentGeo.rotateX(Math.PI / 2);
  const collarAccent = new THREE.Mesh(collarAccentGeo, cyanGlow);
  collarAccent.position.y = 0.455;
  bodyGroup.add(collarAccent);

  // Hover thruster base + glowing halo ring
  const thrusterGeo = trackGeo(new THREE.CylinderGeometry(0.32, 0.22, 0.16, 32));
  const thruster = new THREE.Mesh(thrusterGeo, brushedGraphite);
  thruster.position.y = -0.96;
  bodyGroup.add(thruster);

  const hoverRingGeo = trackGeo(new THREE.TorusGeometry(0.34, 0.024, 14, 42));
  hoverRingGeo.rotateX(Math.PI / 2);
  const hoverRing = new THREE.Mesh(hoverRingGeo, violetTrim);
  hoverRing.position.y = -1.06;
  bodyGroup.add(hoverRing);

  const auraTex = createHoverAuraTexture();
  textures.push(auraTex);
  const auraMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: auraTex,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    })
  );
  const auraGeo = trackGeo(new THREE.PlaneGeometry(2.1, 2.1));
  auraGeo.rotateX(-Math.PI / 2);
  const hoverAura = new THREE.Mesh(auraGeo, auraMat);
  hoverAura.position.y = -1.18;
  bodyGroup.add(hoverAura);

  // --- Neck ---
  const neckGeo = trackGeo(new THREE.CylinderGeometry(0.15, 0.19, 0.24, 24));
  const neck = new THREE.Mesh(neckGeo, brushedGraphite);
  neck.position.y = 0.56;
  bodyGroup.add(neck);

  // --- Head Group (pivots smoothly toward mouse/touch) ---
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 0.99, 0);
  bodyGroup.add(headGroup);

  // Main ceramic helmet
  const headShellGeo = trackGeo(new THREE.SphereGeometry(0.56, 40, 32));
  const headShell = new THREE.Mesh(headShellGeo, whiteCeramic);
  headShell.scale.set(1.16, 0.94, 0.98);
  headShell.castShadow = true;
  headGroup.add(headShell);

  // Subtle graphite rear head cap
  const rearCapGeo = trackGeo(
    new THREE.SphereGeometry(0.52, 32, 24, Math.PI * 0.22, Math.PI * 0.56, Math.PI * 0.2, Math.PI * 0.62)
  );
  const rearCap = new THREE.Mesh(rearCapGeo, brushedGraphite);
  rearCap.rotation.y = Math.PI;
  rearCap.scale.set(1.13, 0.92, 1.0);
  headGroup.add(rearCap);

  // Visor frame bezel (extruded rounded rectangle)
  const visorFrameShape = createRoundedRectShape(0.96, 0.58, 0.23);
  const visorFrameGeo = trackGeo(
    new THREE.ExtrudeGeometry(visorFrameShape, {
      depth: 0.16,
      bevelEnabled: true,
      bevelThickness: 0.045,
      bevelSize: 0.04,
      bevelSegments: 5,
    })
  );
  visorFrameGeo.center();
  const visorFrame = new THREE.Mesh(visorFrameGeo, brushedGraphite);
  visorFrame.position.set(0, -0.01, 0.41);
  headGroup.add(visorFrame);

  // Glossy dark curved visor plate
  const visorShape = createRoundedRectShape(0.87, 0.49, 0.2);
  const visorGeo = trackGeo(
    new THREE.ExtrudeGeometry(visorShape, {
      depth: 0.08,
      bevelEnabled: true,
      bevelThickness: 0.03,
      bevelSize: 0.025,
      bevelSegments: 4,
    })
  );
  visorGeo.center();
  const visor = new THREE.Mesh(visorGeo, visorGlass);
  visor.position.set(0, -0.01, 0.49);
  headGroup.add(visor);

  // Glowing cyan rounded eyes inside visor
  const eyesGroup = new THREE.Group();
  eyesGroup.position.set(0, 0.0, 0.565);
  headGroup.add(eyesGroup);

  const eyeShape = createRoundedRectShape(0.16, 0.19, 0.068);
  const eyeGeo = trackGeo(
    new THREE.ExtrudeGeometry(eyeShape, {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.01,
      bevelSize: 0.008,
      bevelSegments: 3,
    })
  );
  eyeGeo.center();

  const leftEye = new THREE.Mesh(eyeGeo, cyanGlow);
  leftEye.position.set(-0.19, 0.01, 0);
  eyesGroup.add(leftEye);

  const rightEye = new THREE.Mesh(eyeGeo, cyanGlow);
  rightEye.position.set(0.19, 0.01, 0);
  eyesGroup.add(rightEye);

  // Ear audio pods + violet glowing rings
  const earPodGeo = trackGeo(new THREE.CylinderGeometry(0.18, 0.15, 0.12, 24));
  earPodGeo.rotateZ(Math.PI / 2);
  const earRingGeo = trackGeo(new THREE.TorusGeometry(0.145, 0.014, 12, 32));
  earRingGeo.rotateY(Math.PI / 2);

  const leftEar = new THREE.Group();
  leftEar.position.set(-0.65, 0.02, 0.02);
  leftEar.add(new THREE.Mesh(earPodGeo, brushedGraphite));
  const leftEarRing = new THREE.Mesh(earRingGeo, violetTrim);
  leftEarRing.position.x = -0.065;
  leftEar.add(leftEarRing);
  headGroup.add(leftEar);

  const rightEar = new THREE.Group();
  rightEar.position.set(0.65, 0.02, 0.02);
  rightEar.add(new THREE.Mesh(earPodGeo, brushedGraphite));
  const rightEarRing = new THREE.Mesh(earRingGeo, violetTrim);
  rightEarRing.position.x = 0.065;
  rightEar.add(rightEarRing);
  headGroup.add(rightEar);

  // Flexible antenna on right-top of head
  const antennaPivot = new THREE.Group();
  antennaPivot.position.set(0.24, 0.5, -0.04);
  antennaPivot.rotation.z = -0.18;
  headGroup.add(antennaPivot);

  const antennaBaseGeo = trackGeo(new THREE.CylinderGeometry(0.052, 0.068, 0.08, 16));
  antennaPivot.add(new THREE.Mesh(antennaBaseGeo, brushedGraphite));

  const antennaRodGeo = trackGeo(new THREE.CylinderGeometry(0.015, 0.024, 0.36, 12));
  const antennaRod = new THREE.Mesh(antennaRodGeo, softPearl);
  antennaRod.position.y = 0.2;
  antennaPivot.add(antennaRod);

  const antennaTipGeo = trackGeo(new THREE.SphereGeometry(0.055, 18, 18));
  const antennaTip = new THREE.Mesh(antennaTipGeo, amberNode);
  antennaTip.position.y = 0.4;
  antennaPivot.add(antennaTip);

  // --- Articulated Arms ---
  function createArm(side: -1 | 1): THREE.Group {
    const armPivot = new THREE.Group();
    armPivot.position.set(side * 0.72, 0.24, 0);

    const shoulderGeo = trackGeo(new THREE.SphereGeometry(0.145, 20, 20));
    const shoulder = new THREE.Mesh(shoulderGeo, darkJoint);
    armPivot.add(shoulder);

    const shoulderTrimGeo = trackGeo(new THREE.TorusGeometry(0.135, 0.012, 10, 24));
    shoulderTrimGeo.rotateY(Math.PI / 2);
    const shoulderTrim = new THREE.Mesh(shoulderTrimGeo, cyanGlow);
    shoulderTrim.position.x = side * 0.04;
    armPivot.add(shoulderTrim);

    const upperArmGeo = trackGeo(new THREE.CapsuleGeometry(0.105, 0.24, 12, 20));
    const upperArm = new THREE.Mesh(upperArmGeo, whiteCeramic);
    upperArm.position.set(side * 0.08, -0.26, 0);
    upperArm.rotation.z = side * 0.14;
    upperArm.castShadow = true;
    armPivot.add(upperArm);

    const cuffGeo = trackGeo(new THREE.CylinderGeometry(0.095, 0.088, 0.08, 18));
    const cuff = new THREE.Mesh(cuffGeo, brushedGraphite);
    cuff.position.set(side * 0.12, -0.49, 0.02);
    cuff.rotation.z = side * 0.14;
    armPivot.add(cuff);

    const handGeo = trackGeo(new THREE.SphereGeometry(0.105, 20, 20));
    const hand = new THREE.Mesh(handGeo, softPearl);
    hand.scale.set(0.95, 1.15, 0.85);
    hand.position.set(side * 0.14, -0.62, 0.05);
    armPivot.add(hand);

    return armPivot;
  }

  const leftArm = createArm(-1);
  const rightArm = createArm(1);
  bodyGroup.add(leftArm);
  bodyGroup.add(rightArm);

  return {
    root,
    bodyGroup,
    headGroup,
    leftArm,
    rightArm,
    eyesGroup,
    leftEye,
    rightEye,
    antennaPivot,
    antennaTipMat: amberNode,
    chestRing,
    hoverRing,
    hoverAura,
    eyeMat: cyanGlow,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
