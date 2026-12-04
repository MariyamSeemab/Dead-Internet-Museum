import * as THREE from 'three';
import {
  Scene, Group, Color, Vector3, Mesh,
  MeshStandardMaterial, AmbientLight, HemisphereLight, DirectionalLight,
  FogExp2, RepeatWrapping, SRGBColorSpace,
  BoxGeometry, PlaneGeometry, DoubleSide,
  SphereGeometry, CylinderGeometry,
  SpotLight, PointLight,
  InstancedMesh, Matrix4, LinearMipmapLinearFilter
} from 'three';
import { Frame } from './frame';
import type { ArtworkMeta, Bounds, RectXZ } from './types';


/** Proximity record for an artwork or tech object — used by controls for plaque & minimap */
export type ProximityPoint = {
  x: number; z: number;
  label: string; sublabel?: string;
  kind: 'artwork' | 'tech';
};

/** Create a pedestal base for technology objects */
function makeTechPedestal(): Group {
  const g = new Group();
  const base = new Mesh(
    new BoxGeometry(0.8, 0.5, 0.8),
    new MeshStandardMaterial({ color: 0x2c2c2c, roughness: 0.6, metalness: 0.3 })
  );
  base.castShadow = true; base.receiveShadow = true;
  base.position.y = 0.25;

  const top = new Mesh(
    new BoxGeometry(0.9, 0.1, 0.9),
    new MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.5, metalness: 0.4 })
  );
  top.position.y = 0.5 + 0.05;
  top.castShadow = true; top.receiveShadow = true;

  g.add(base, top);
  return g;
}

/** Create old technology 3D objects */
function createTechObject(type: string): Group {
  const g = new Group();
  const pedestal = makeTechPedestal();
  g.add(pedestal);

  let obj: Mesh;
  
  switch(type) {
    case 'crt-monitor':
      // CRT Monitor
      const monitor = new Mesh(
        new BoxGeometry(0.6, 0.5, 0.5),
        new MeshStandardMaterial({ color: 0xd4d4d4, roughness: 0.3, metalness: 0.1 })
      );
      monitor.position.y = 0.6 + 0.25;
      
      const screen = new Mesh(
        new BoxGeometry(0.5, 0.35, 0.02),
        new MeshStandardMaterial({ color: 0x001a00, roughness: 0.1, metalness: 0.8, emissive: 0x002200, emissiveIntensity: 0.5 })
      );
      screen.position.set(0, 0.6 + 0.25, 0.26);
      
      g.add(monitor, screen);
      obj = monitor;
      break;
      
    case 'old-computer':
      // Desktop tower
      const tower = new Mesh(
        new BoxGeometry(0.3, 0.6, 0.4),
        new MeshStandardMaterial({ color: 0xe8e8e8, roughness: 0.5, metalness: 0.2 })
      );
      tower.position.y = 0.6 + 0.3;
      
      const drive = new Mesh(
        new BoxGeometry(0.25, 0.05, 0.02),
        new MeshStandardMaterial({ color: 0x000000, roughness: 0.3 })
      );
      drive.position.set(0, 0.8, 0.21);
      
      g.add(tower, drive);
      obj = tower;
      break;
      
    case 'router':
      // Old router with antennas
      const routerBody = new Mesh(
        new BoxGeometry(0.4, 0.1, 0.3),
        new MeshStandardMaterial({ color: 0x1e1e1e, roughness: 0.4, metalness: 0.3 })
      );
      routerBody.position.y = 0.6 + 0.05;
      
      const antenna1 = new Mesh(
        new CylinderGeometry(0.01, 0.01, 0.3),
        new MeshStandardMaterial({ color: 0x000000 })
      );
      antenna1.position.set(-0.15, 0.75, 0);
      
      const antenna2 = new Mesh(
        new CylinderGeometry(0.01, 0.01, 0.3),
        new MeshStandardMaterial({ color: 0x000000 })
      );
      antenna2.position.set(0.15, 0.75, 0);
      
      // LED lights
      const led = new Mesh(
        new SphereGeometry(0.02),
        new MeshStandardMaterial({ color: 0x00ff00, emissive: 0x00ff00, emissiveIntensity: 2 })
      );
      led.position.set(0, 0.65, 0.16);
      
      g.add(routerBody, antenna1, antenna2, led);
      obj = routerBody;
      break;
      
    case 'modem':
      // Classic dial-up modem
      const modem = new Mesh(
        new BoxGeometry(0.35, 0.08, 0.25),
        new MeshStandardMaterial({ color: 0xcccccc, roughness: 0.4, metalness: 0.2 })
      );
      modem.position.y = 0.6 + 0.04;
      
      // Blinking lights
      for (let i = 0; i < 5; i++) {
        const light = new Mesh(
          new SphereGeometry(0.015),
          new MeshStandardMaterial({ 
            color: i % 2 === 0 ? 0xff0000 : 0x00ff00, 
            emissive: i % 2 === 0 ? 0xff0000 : 0x00ff00, 
            emissiveIntensity: 1.5 
          })
        );
        light.position.set(-0.12 + i * 0.06, 0.65, 0.13);
        g.add(light);
      }
      
      g.add(modem);
      obj = modem;
      break;
      
    case 'floppy-disk':
      // Giant floppy disk
      const disk = new Mesh(
        new BoxGeometry(0.4, 0.4, 0.05),
        new MeshStandardMaterial({ color: 0x000000, roughness: 0.6 })
      );
      disk.position.y = 0.6 + 0.2;
      disk.rotation.y = Math.PI / 6;
      
      const label = new Mesh(
        new BoxGeometry(0.3, 0.2, 0.001),
        new MeshStandardMaterial({ color: 0xffffff })
      );
      label.position.set(0, 0.6 + 0.25, 0.026);
      
      const metalShutter = new Mesh(
        new BoxGeometry(0.35, 0.05, 0.001),
        new MeshStandardMaterial({ color: 0x888888, metalness: 0.8 })
      );
      metalShutter.position.set(0, 0.6 + 0.05, 0.026);
      
      g.add(disk, label, metalShutter);
      obj = disk;
      break;
      
    default:
      // Default: Generic retro computer
      obj = new Mesh(
        new BoxGeometry(0.4, 0.4, 0.4),
        new MeshStandardMaterial({ color: 0xaaaaaa, roughness: 0.5, metalness: 0.3 })
      );
      obj.position.y = 0.6 + 0.2;
      g.add(obj);
  }
  
  obj.castShadow = true;
  obj.receiveShadow = true;
  
  return g;
}

/** Add technology objects at section centers - returns array for raycasting */
function addTechObjectsAtSectionCenters(
  scene: Scene,
  sections: Array<{x0:number;x1:number;z0:number;z1:number}>,
  proximityPoints: ProximityPoint[],
  techLights: SpotLight[]
): Array<{mesh: Mesh; techType: string; position: Vector3}> {
  const techTypes = [
    { type: 'crt-monitor', name: 'CRT Monitor', era: '1970s-2000s' },
    { type: 'old-computer', name: 'Desktop PC', era: '1980s-2010s' },
    { type: 'router', name: 'WiFi Router', era: '1990s-2020s' },
    { type: 'modem', name: 'Dial-Up Modem', era: '1980s-2000s' },
    { type: 'floppy-disk', name: '3.5" Floppy Disk', era: '1980s-2000s' },
  ];

  const techObjects: Array<{mesh: Mesh; techType: string; position: Vector3}> = [];

  sections.forEach((section, i) => {
    const cx = (section.x0 + section.x1) * 0.5;
    const cz = (section.z0 + section.z1) * 0.5;
    
    // Choose tech type (cycle through types)
    const tech = techTypes[i % techTypes.length];
    
    // Create tech object
    const techObj = createTechObject(tech.type);
    techObj.position.set(cx, 0, cz);
    
    // Mark all meshes in the group as clickable
    techObj.traverse((child) => {
      if (child instanceof Mesh) {
        child.userData.techType = tech.type;
        child.userData.techName = tech.name;
        techObjects.push({
          mesh: child,
          techType: tech.type,
          position: new Vector3(cx, 0, cz)
        });
      }
    });
    
    scene.add(techObj);
    
    // Spotlight on tech object
    const spotLight = new SpotLight(0xffffff, 0.0, 7.0, Math.PI / 6, 0.5, 1.5);
    spotLight.position.set(cx, 3.0, cz);
    spotLight.target.position.set(cx, 0.5, cz);
    spotLight.castShadow = false;
    scene.add(spotLight, spotLight.target);
    techLights.push(spotLight);
    
    // Add label
    createTechLabel(scene, cx, cz, tech.name, tech.era);
    
    // Add to proximity points
    proximityPoints.push({
      x: cx,
      z: cz,
      label: tech.name,
      sublabel: tech.era,
      kind: 'tech'
    });
  });
  
  return techObjects;
}

/** Create floating label for tech objects */
function createTechLabel(scene: Scene, cx: number, cz: number, name: string, era: string) {
  const W = 512, H = 96;
  const c = document.createElement('canvas');
  c.width = W; c.height = H;
  const g = c.getContext('2d')!;

  // Dark background
  g.fillStyle = 'rgba(0, 0, 0, 0.85)';
  const r = 15;
  g.beginPath();
  g.moveTo(r, 0); g.lineTo(W - r, 0);
  g.quadraticCurveTo(W, 0, W, r);
  g.lineTo(W, H - r); g.quadraticCurveTo(W, H, W - r, H);
  g.lineTo(r, H); g.quadraticCurveTo(0, H, 0, H - r);
  g.lineTo(0, r); g.quadraticCurveTo(0, 0, r, 0);
  g.closePath(); g.fill();

  // Border
  g.strokeStyle = 'rgba(90, 176, 255, 0.5)';
  g.lineWidth = 2;
  g.stroke();

  // Name text
  g.fillStyle = '#5ab0ff';
  g.font = 'bold 32px Inter, Arial';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillText(name, W / 2, H * 0.4);

  // Era text
  g.fillStyle = '#ffd700';
  g.font = '20px Inter, Arial';
  g.fillText(era, W / 2, H * 0.72);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = SRGBColorSpace;

  const mat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false });
  const geo = new THREE.PlaneGeometry(1.2, 1.2 * (H / W));
  const mesh = new Mesh(geo, mat);

  mesh.position.set(cx, 2.0, cz);
  mesh.userData['isBillboard'] = true;
  scene.add(mesh);
  
  return mesh;
}

type BuildOpts = { imagesBase: string; artworks: ArtworkMeta[]; renderer?: THREE.WebGLRenderer };

/** a straight wall segment we can hang to */
type WallSeg =
  | { kind: 'X';  z: number; x0: number; x1: number; nZ:  1 | -1 } // long along X, normal along Z
  | { kind: 'Z';  x: number; z0: number; z1: number; nX:  1 | -1 }; // long along Z, normal along X

let sharedPumpkinFaceTex: THREE.CanvasTexture | null = null;
function getPumpkinFaceTexture() {
  if (sharedPumpkinFaceTex) return sharedPumpkinFaceTex;
  const c = document.createElement('canvas'); c.width = 128; c.height = 128;
  const ctx = c.getContext('2d')!;
  ctx.clearRect(0,0,128,128);
  ctx.fillStyle = '#ffb000';
  ctx.shadowColor = '#ff6600'; ctx.shadowBlur = 18;
  const tri = (x:number,y:number,s:number,flip=false)=>{ctx.beginPath();ctx.moveTo(x,y+(flip?s:-s));ctx.lineTo(x-s,y+(flip?-s:s));ctx.lineTo(x+s,y+(flip?-s:s));ctx.closePath();ctx.fill();};
  tri(44,48,12); tri(84,48,12);
  ctx.beginPath(); ctx.moveTo(34,78); ctx.lineTo(50,90); ctx.lineTo(64,78); ctx.lineTo(78,90); ctx.lineTo(94,78); ctx.lineTo(88,100); ctx.lineTo(40,100); ctx.closePath(); ctx.fill();
  sharedPumpkinFaceTex = new THREE.CanvasTexture(c);
  sharedPumpkinFaceTex.colorSpace = SRGBColorSpace;
  sharedPumpkinFaceTex.generateMipmaps = false;
  sharedPumpkinFaceTex.minFilter = THREE.LinearFilter;
  return sharedPumpkinFaceTex;
}

function makePumpkin(): Group {
  const g = new Group();
  const bodyMat = new MeshStandardMaterial({ color: 0xff6a00, roughness: 0.75, metalness: 0.05, emissive: 0x331100, emissiveIntensity: 0.25 });
  const body = new Mesh(new THREE.SphereGeometry(0.28, 16, 14), bodyMat);
  body.scale.set(1, 0.82, 1);
  body.position.y = 0.23;
  body.castShadow = true; body.receiveShadow = true;
  g.add(body);
  const stem = new Mesh(new THREE.CylinderGeometry(0.03, 0.05, 0.1, 8), new MeshStandardMaterial({ color: 0x4a7a2a, roughness: 0.9 }));
  stem.position.y = 0.48;
  g.add(stem);
  // face
  const face = new Mesh(new THREE.PlaneGeometry(0.28,0.28), new THREE.MeshBasicMaterial({ map: getPumpkinFaceTexture(), transparent: true }));
  face.position.set(0,0.24,0.24);
  g.add(face);
  const glow = new THREE.PointLight(0xff7a00, 0.7, 3.5, 2);
  glow.position.set(0,0.22,0.12);
  g.add(glow);
  return g;
}

function makeGhost(): Group {
  const g = new Group();
  const clothMat = new MeshStandardMaterial({
    color: 0xf4f7ff, roughness: 0.35, metalness: 0.0,
    transparent: true, opacity: 0.88, emissive: 0xdde8ff, emissiveIntensity: 0.22, side: THREE.DoubleSide
  });
  const clothDark = new MeshStandardMaterial({
    color: 0xe8eefc, roughness: 0.45, metalness: 0.0,
    transparent: true, opacity: 0.72, emissive: 0xcfdcff, emissiveIntensity: 0.12, side: THREE.DoubleSide
  });

  // Head / hood
  const head = new Mesh(new THREE.SphereGeometry(0.34, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.78), clothMat);
  head.scale.set(1, 1.02, 0.98);
  head.position.y = 1.28;
  g.add(head);

  // Face veil / inner shadow
  const faceShade = new Mesh(new THREE.SphereGeometry(0.30, 20, 16, 0, Math.PI * 2, 0, Math.PI * 0.72), new THREE.MeshBasicMaterial({ color: 0x0b1020, transparent: true, opacity: 0.12 }));
  faceShade.position.set(0, 1.25, 0.04);
  faceShade.scale.set(0.98, 1, 0.96);
  g.add(faceShade);

  // Body drape
  const body = new Mesh(new THREE.CylinderGeometry(0.30, 0.52, 0.78, 28, 1, true), clothMat);
  body.position.y = 0.86;
  g.add(body);

  // Flowing skirt layers
  const skirt = new Mesh(new THREE.ConeGeometry(0.58, 0.55, 28, 1, true), clothMat);
  skirt.position.y = 0.52;
  skirt.rotation.x = Math.PI;
  g.add(skirt);

  // Wavy cloth hem
  const hemCount = 10;
  for (let i = 0; i < hemCount; i++) {
    const a = (i / hemCount) * Math.PI * 2;
    const r = 0.46 + (i % 2 ? 0.05 : -0.02);
    const drop = 0.08 + (i % 3) * 0.03;
    const wave = new Mesh(new THREE.SphereGeometry(0.12, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2), clothDark);
    wave.scale.set(1.25, 0.7 + drop, 1.25);
    wave.position.set(Math.cos(a) * r, 0.34 - drop * 0.35, Math.sin(a) * r);
    wave.rotation.y = -a;
    g.add(wave);
  }

  // Arms (sheet sleeves)
  const sleeveGeo = new THREE.CapsuleGeometry(0.075, 0.32, 4, 10);
  const armL = new Mesh(sleeveGeo, clothMat);
  armL.position.set(-0.34, 0.98, 0.08);
  armL.rotation.set(0.25, 0, 1.05);
  const armR = new Mesh(sleeveGeo, clothMat);
  armR.position.set(0.34, 0.96, 0.06);
  armR.rotation.set(0.35, 0, -0.95);
  g.add(armL, armR);

  // Hollow eyes + mouth
  const eyeMat = new THREE.MeshBasicMaterial({ color: 0x02040a });
  const eyeGlowMat = new THREE.MeshBasicMaterial({ color: 0x9fd3ff, transparent: true, opacity: 0.22 });
  const makeEye = (x: number) => {
    const eg = new Group();
    const glowEye = new Mesh(new THREE.CircleGeometry(0.055, 20), eyeGlowMat);
    const eye = new Mesh(new THREE.CircleGeometry(0.038, 20), eyeMat);
    eye.position.z = 0.001;
    eg.add(glowEye, eye);
    eg.position.set(x, 1.30, 0.315);
    eg.rotation.y = x < 0 ? 0.08 : -0.08;
    return eg;
  };
  const eyeL = makeEye(-0.1);
  const eyeR = makeEye(0.1);
  g.add(eyeL, eyeR);

  const mouth = new Mesh(new THREE.CircleGeometry(0.055, 24), eyeMat);
  mouth.scale.set(1.0, 1.35, 1);
  mouth.position.set(0, 1.17, 0.318);
  g.add(mouth);

  // Subtle under-glow
  const glow = new THREE.PointLight(0xcfe3ff, 0.6, 4.8, 2);
  glow.position.set(0, 1.05, 0.1);
  g.add(glow);

  g.userData.isGhost = true;
  return g;
}

function addHalloweenDecor(scene: Scene, bounds: {minX:number;maxX:number;minZ:number;maxZ:number}, _H: number) {
  const ghosts: Group[] = [];
  const tickables: Array<{tick:(t:number,dt:number)=>void}> = [];
  // Pumpkins around edges and corners
  const pumpkinSpots = [
    [bounds.minX+1.2, bounds.minZ+1.2], [bounds.maxX-1.2, bounds.minZ+1.2],
    [bounds.minX+1.2, bounds.maxZ-1.2], [bounds.maxX-1.2, bounds.maxZ-1.2],
    [0, bounds.minZ+1.5], [0, bounds.maxZ-1.5], [bounds.minX+1.5, 0], [bounds.maxX-1.5, 0],
  ];
  pumpkinSpots.forEach(([x,z], i) => {
    const p = makePumpkin();
    p.position.set(x, 0, z);
    p.rotation.y = i * 0.7;
    const s = 0.85 + (i % 3) * 0.12;
    p.scale.setScalar(s);
    scene.add(p);
  });

  // Floating ghosts
  const ghostSpots = [[-10, 3], [10, -3], [0, 18], [22, 0], [-22, 0], [0, -6]];
  ghostSpots.forEach(([x,z], i) => {
    const g = makeGhost();
    g.position.set(x, 0.2 + (i%2)*0.15, z);
    g.rotation.y = i * 0.9;
    g.userData.floatOffset = i * 1.1;
    scene.add(g);
    ghosts.push(g);
  });

  // Wall cobwebs / Halloween decals
  const webTex = (size=256) => {
    const c=document.createElement('canvas'); c.width=size; c.height=size; const ctx=c.getContext('2d')!;
    ctx.clearRect(0,0,size,size); ctx.strokeStyle='rgba(255,255,255,0.85)'; ctx.lineWidth=2; ctx.shadowColor='rgba(255,255,255,0.5)'; ctx.shadowBlur=5;
    const cx=size*0.08, cy=size*0.08, r=size*0.9;
    for(let i=0;i<7;i++){const a=(Math.PI/1.7)*(i/6); ctx.beginPath(); ctx.moveTo(cx,cy); ctx.lineTo(cx+Math.cos(a)*r, cy+Math.sin(a)*r); ctx.stroke();}
    for(let k=1;k<=5;k++){ctx.beginPath(); for(let i=0;i<7;i++){const a=(Math.PI/1.7)*(i/6); const rr=r*(k/5.5); const x=cx+Math.cos(a)*rr, y=cy+Math.sin(a)*rr; i?ctx.lineTo(x,y):ctx.moveTo(x,y);} ctx.stroke();}
    const t=new THREE.CanvasTexture(c); t.colorSpace=SRGBColorSpace; return t;
  };
  const sharedWebMat = new THREE.MeshBasicMaterial({ map:webTex(), transparent:true, opacity:0.95, depthWrite:false, side:THREE.DoubleSide });
  const webPlacements = [
    // Atrium upper corners (rooftop corners only)
    {x:-15.75,y:3.2,z:-9.65,ry:0, s:1.7},{x:-15.65,y:3.2,z:-9.75,ry:Math.PI/2, s:1.7},
    {x: 15.75,y:3.2,z:-9.65,ry:0, s:1.7},{x: 15.65,y:3.2,z:-9.75,ry:-Math.PI/2, s:1.7},
    {x:-15.75,y:3.2,z: 9.65,ry:Math.PI, s:1.7},{x:-15.65,y:3.2,z: 9.75,ry:Math.PI/2, s:1.7},
    {x: 15.75,y:3.2,z: 9.65,ry:Math.PI, s:1.7},{x: 15.65,y:3.2,z: 9.75,ry:-Math.PI/2, s:1.7},
    // North room upper corners
    {x:-13.75,y:3.2,z:10.35,ry:0, s:1.6},{x:-13.65,y:3.2,z:10.25,ry:Math.PI/2, s:1.6},
    {x: 13.75,y:3.2,z:10.35,ry:0, s:1.6},{x: 13.65,y:3.2,z:10.25,ry:-Math.PI/2, s:1.6},
    {x:-13.75,y:3.2,z:23.65,ry:Math.PI, s:1.6},{x:-13.65,y:3.2,z:23.75,ry:Math.PI/2, s:1.6},
    {x: 13.75,y:3.2,z:23.65,ry:Math.PI, s:1.6},{x: 13.65,y:3.2,z:23.75,ry:-Math.PI/2, s:1.6},
    // East room upper corners
    {x:16.25,y:3.2,z:-7.65,ry:0, s:1.5},{x:16.35,y:3.2,z:-7.75,ry:Math.PI/2, s:1.5},
    {x:29.75,y:3.2,z:-7.65,ry:0, s:1.5},{x:29.65,y:3.2,z:-7.75,ry:-Math.PI/2, s:1.5},
    {x:16.25,y:3.2,z: 7.65,ry:Math.PI, s:1.5},{x:16.35,y:3.2,z: 7.75,ry:Math.PI/2, s:1.5},
    {x:29.75,y:3.2,z: 7.65,ry:Math.PI, s:1.5},{x:29.65,y:3.2,z: 7.75,ry:-Math.PI/2, s:1.5},
    // West room upper corners
    {x:-29.75,y:3.2,z:-7.65,ry:0, s:1.5},{x:-29.65,y:3.2,z:-7.75,ry:Math.PI/2, s:1.5},
    {x:-16.25,y:3.2,z:-7.65,ry:0, s:1.5},{x:-16.35,y:3.2,z:-7.75,ry:-Math.PI/2, s:1.5},
    {x:-29.75,y:3.2,z: 7.65,ry:Math.PI, s:1.5},{x:-29.65,y:3.2,z: 7.75,ry:Math.PI/2, s:1.5},
    {x:-16.25,y:3.2,z: 7.65,ry:Math.PI, s:1.5},{x:-16.35,y:3.2,z: 7.75,ry:-Math.PI/2, s:1.5},
  ];
  webPlacements.forEach(w => { const m=new Mesh(new THREE.PlaneGeometry(1.2*w.s,1.2*w.s), sharedWebMat); m.position.set(w.x,w.y,w.z); m.rotation.y=w.ry; scene.add(m); });

  // extra hanging ghost/bat decals on walls
  const decalTexCache = new Map<string, THREE.CanvasTexture>();
  const decalTex = (emoji: string, tint: string) => {
    const key = `${emoji}|${tint}`;
    const cached = decalTexCache.get(key);
    if (cached) return cached;
    const c=document.createElement('canvas'); c.width=256; c.height=256; const ctx=c.getContext('2d')!;
    ctx.clearRect(0,0,256,256); ctx.font='160px serif'; ctx.textAlign='center'; ctx.textBaseline='middle';
    ctx.shadowColor=tint; ctx.shadowBlur=24; ctx.fillText(emoji,128,140);
    const t=new THREE.CanvasTexture(c); t.colorSpace=SRGBColorSpace; t.generateMipmaps=false; t.minFilter=THREE.LinearFilter;
    decalTexCache.set(key, t);
    return t;
  };
  const decals = [
    { e:'👻', x:-15.8, y:2.1, z: 4, ry: Math.PI/2 },
    { e:'🦇', x: 15.8, y:2.6, z:-4, ry:-Math.PI/2 },
    { e:'🕷️', x:-29.8, y:2.5, z: 0, ry: Math.PI/2 },
    { e:'🦇', x: 29.8, y:2.7, z: 2, ry:-Math.PI/2 },
    { e:'🎃', x: 0, y:2.2, z: 23.8, ry: Math.PI },
    { e:'👻', x: 8, y:2.4, z:-9.8, ry: 0 },
  ];
  decals.forEach(d => { const m=new Mesh(new THREE.PlaneGeometry(1.1,1.1), new THREE.MeshBasicMaterial({map:decalTex(d.e,'#ff8a00'), transparent:true, opacity:0.95, depthWrite:false})); m.position.set(d.x,d.y,d.z); m.rotation.y=d.ry; scene.add(m); });

  // Hanging bats near ceiling corners
  const batTex = (() => { const c=document.createElement('canvas'); c.width=128; c.height=64; const ctx=c.getContext('2d')!; ctx.fillStyle='#111'; ctx.beginPath(); ctx.moveTo(64,38); ctx.quadraticCurveTo(48,20,20,28); ctx.quadraticCurveTo(34,34,24,44); ctx.quadraticCurveTo(44,40,64,50); ctx.quadraticCurveTo(84,40,104,44); ctx.quadraticCurveTo(94,34,108,28); ctx.quadraticCurveTo(80,20,64,38); ctx.fill(); const t=new THREE.CanvasTexture(c); t.colorSpace=SRGBColorSpace; return t; })();
  [[ -14,3.25,-8,0.8],[14,3.2,-7,-0.5],[ -12,3.3,22,0.4],[12,3.25,21,-0.3],[-28,3.2,5,0.6],[28,3.2,-4,-0.7]].forEach(([x,y,z,ry],i)=>{
    const b=new Mesh(new THREE.PlaneGeometry(0.7,0.35), new THREE.MeshBasicMaterial({map:batTex,transparent:true,opacity:0.9,depthWrite:false,side:THREE.DoubleSide}));
    b.position.set(x,y,z); b.rotation.y=ry; b.rotation.z = (i%2?0.12:-0.12); scene.add(b);
  });

  // Scary Halloween lights (flickering)
  const accents = [
    [-8,2.6,-5,0xff5a00,0.9],[8,2.6,5,0x8a2be2,0.7],[0,2.8,16,0xff2d00,0.8],
    [-22,2.6,0,0x66ff66,0.45],[22,2.6,0,0xff6600,0.8],[-12,2.4,22,0xff1a00,0.9],[12,2.4,22,0x9933ff,0.75],
    [0,2.5,-8,0xff3300,0.7],[-6,2.5,6,0x7fff00,0.35],[6,2.5,6,0xff6600,0.65]
  ];
  accents.forEach(([x,y,z,col,base]) => {
    const l=new PointLight(col as number, base as number, 16, 2);
    l.position.set(x as number,y as number,z as number); scene.add(l);
    const phase=Math.random()*Math.PI*2; const speed=2+Math.random()*4;
    tickables.push({tick:(t:number)=>{ l.intensity = (base as number) * (0.75 + Math.sin(t*0.001*speed+phase)*0.2 + (Math.random()<0.03? -0.35:0)); }});
  });

  // 2) Sagging frayed cables
  const createFrayedCable = (pts: THREE.Vector3[]) => {
    const curve=new THREE.CatmullRomCurve3(pts);
    const cable=new Mesh(new THREE.TubeGeometry(curve,16,0.012,6,false), new MeshStandardMaterial({color:0x1b1b1b,roughness:0.9}));
    const spark=new Mesh(new THREE.SphereGeometry(0.025,8,8), new MeshStandardMaterial({color:0xffcc66,emissive:0xff6600,emissiveIntensity:0}));
    spark.position.copy(pts[pts.length-1]);
    cable.add(spark);
    tickables.push({tick:()=>{ (spark.material as MeshStandardMaterial).emissiveIntensity = Math.random()<0.03 ? 2+Math.random()*3 : 0; }});
    return cable;
  };
  [
    [new THREE.Vector3(-15.6,3.55,6), new THREE.Vector3(-15.2,2.9,6.3), new THREE.Vector3(-15.4,2.3,6.6)],
    [new THREE.Vector3(15.6,3.55,-5), new THREE.Vector3(15.2,3.0,-4.7), new THREE.Vector3(15.4,2.4,-4.4)],
    [new THREE.Vector3(-8,3.55,23.6), new THREE.Vector3(-7.7,2.8,23.2), new THREE.Vector3(-7.5,2.2,23.4)],
    [new THREE.Vector3(22,3.55,7.6), new THREE.Vector3(22.4,2.9,7.2), new THREE.Vector3(22.2,2.3,7.0)],
  ].forEach(pts=>scene.add(createFrayedCable(pts)));

  // 3) Dead pixel haze
  const createDeadPixelHaze = (count=180, w=18,h=3.2,d=16, ox=0,oz=0) => {
    const pos=new Float32Array(count*3);
    for(let i=0;i<count;i++){ pos[i*3]=(Math.random()-0.5)*w+ox; pos[i*3+1]=Math.random()*h+0.2; pos[i*3+2]=(Math.random()-0.5)*d+oz; }
    const geo=new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos,3));
    const pix=document.createElement('canvas'); pix.width=pix.height=8; const pctx=pix.getContext('2d')!; pctx.fillStyle='#7cffc7'; pctx.fillRect(1,1,6,6);
    const mat=new THREE.PointsMaterial({size:0.045,map:new THREE.CanvasTexture(pix),transparent:true,opacity:0.45,depthWrite:false});
    const points=new THREE.Points(geo,mat);
    tickables.push({tick:(_t,dt)=>{ const a=(geo.attributes.position as THREE.BufferAttribute).array as Float32Array; for(let i=0;i<count;i++){ a[i*3+1]+=dt*0.06; a[i*3]+=Math.sin(i+a[i*3+1])*dt*0.01; if(a[i*3+1]>h+0.2){a[i*3+1]=0.2; a[i*3]=(Math.random()-0.5)*w+ox; a[i*3+2]=(Math.random()-0.5)*d+oz;} } (geo.attributes.position as THREE.BufferAttribute).needsUpdate=true; }});
    scene.add(points);
  };
  createDeadPixelHaze(140, 28, 3.0, 18, 0, 0);
  createDeadPixelHaze(80, 24, 2.8, 12, 0, 17);

  // 4) Data drip wall decals
  const createDataDrip = (w=1.2,h=1.8) => {
    const c=document.createElement('canvas'); c.width=128; c.height=256; const ctx=c.getContext('2d')!;
    const tex=new THREE.CanvasTexture(c); tex.colorSpace=SRGBColorSpace;
    const drips=Array.from({length:10},()=>({x:Math.random()*c.width,y:Math.random()*c.height,len:20+Math.random()*60,speed:20+Math.random()*40}));
    let last=0;
    const draw=(now:number)=>{ if(now-last<66) return; last=now; ctx.clearRect(0,0,c.width,c.height); drips.forEach(d=>{ d.y+=d.speed*0.016; if(d.y-d.len>c.height){d.y=-Math.random()*40; d.x=Math.random()*c.width;} const g=ctx.createLinearGradient(0,d.y-d.len,0,d.y); g.addColorStop(0,'rgba(80,255,120,0)'); g.addColorStop(1,'rgba(80,255,120,0.35)'); ctx.strokeStyle=g; ctx.lineWidth=2; ctx.beginPath(); ctx.moveTo(d.x,d.y-d.len); ctx.lineTo(d.x,d.y); ctx.stroke(); }); tex.needsUpdate=true; };
    const mesh=new Mesh(new THREE.PlaneGeometry(w,h), new THREE.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false}));
    tickables.push({tick:(t)=>draw(t)});
    return mesh;
  };
  [{x:-15.74,y:2.7,z:2,ry:Math.PI/2},{x:15.74,y:2.7,z:-2,ry:-Math.PI/2},{x:-6,y:2.7,z:23.74,ry:Math.PI},{x:20,y:2.7,z:7.74,ry:Math.PI}].forEach(p=>{ const m=createDataDrip(); m.position.set(p.x,p.y,p.z); m.rotation.y=p.ry; scene.add(m); });

  return { ghosts, tickables };
}

export async function buildGallery(scene: Scene, opts: BuildOpts) {
  // -----------------------------
  // Dimensions (meters)
  // -----------------------------
  const H = 3.6;                     // wall/ceiling height
  const WALL_T = 0.22;               // wall thickness
  const DOOR_W = 3.0;                // standard doorway width
  const WALL_GAP = 0.2;              // ~2 cm gap for frames from wall plane
  const CAP_MARGIN = 0.80;           // margin from segment edges when hanging
  const SPACING = 3.6;               // desired center-to-center spacing of frames
  const FRAME_W = 1.8;
  const HALF_W  = FRAME_W * 0.5;

  // Room rectangles (centered roughly around origin)
  // Atrium (main), North (forward), East (right), West (left)
  const R_ATRIUM = { x0: -16, x1:  16, z0: -10, z1:  10 };
  const R_NORTH  = { x0: -14, x1:  14, z0:  10, z1:  24 };
  const R_EAST   = { x0:  16, x1:  30, z0:  -8, z1:   8 };
  const R_WEST   = { x0: -30, x1: -16, z0:  -8, z1:   8 };

  // Global extents (for floor & bounds)
  const MIN_X = Math.min(R_ATRIUM.x0, R_NORTH.x0, R_EAST.x0, R_WEST.x0);
  const MAX_X = Math.max(R_ATRIUM.x1, R_NORTH.x1, R_EAST.x1, R_WEST.x1);
  const MIN_Z = Math.min(R_ATRIUM.z0, R_NORTH.z0, R_EAST.z0, R_WEST.z0);
  const MAX_Z = Math.max(R_ATRIUM.z1, R_NORTH.z1, R_EAST.z1, R_WEST.z1);
  const SIZE_X = MAX_X - MIN_X;
  const SIZE_Z = MAX_Z - MIN_Z;

  // -----------------------------
  // Scene look & fog
  // -----------------------------
  scene.background = new Color(0x1a1020);
  scene.fog = new FogExp2(0x2a1530, 0.014);

  // -----------------------------
  // Textures & PBR materials
  // -----------------------------
  // Max anisotropy for sharp textures at grazing angles (floors, walls)
  const maxAniso = opts.renderer?.capabilities.getMaxAnisotropy() ?? 4;

  const makeHalloweenFloorTexture = () => {
    const c = document.createElement('canvas'); c.width = 512; c.height = 512;
    const ctx = c.getContext('2d')!;
    ctx.fillStyle = '#1b1410'; ctx.fillRect(0,0,512,512);
    const tile = 128;
    for (let y=0;y<4;y++) for (let x=0;x<4;x++) {
      const ox=x*tile, oy=y*tile;
      ctx.fillStyle = (x+y)%2===0 ? '#241a14' : '#1a120d';
      ctx.fillRect(ox+2,oy+2,tile-4,tile-4);
      ctx.strokeStyle = 'rgba(255,120,20,0.18)'; ctx.lineWidth = 2;
      ctx.strokeRect(ox+4,oy+4,tile-8,tile-8);
      // subtle crack
      ctx.strokeStyle = 'rgba(120,80,50,0.35)'; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(ox+20,oy+30); ctx.lineTo(ox+55,oy+52); ctx.lineTo(ox+90,oy+44); ctx.stroke();
      // tiny pumpkin glyph on some tiles
      if ((x+y)%3===0) { ctx.fillStyle='rgba(255,120,0,0.7)'; ctx.beginPath(); ctx.arc(ox+64,oy+68,10,0,Math.PI*2); ctx.fill(); ctx.fillStyle='#4a7a2a'; ctx.fillRect(ox+62,oy+54,4,6); }
      if ((x+y)%4===1) { ctx.strokeStyle='rgba(255,255,255,0.25)'; ctx.lineWidth=1; for(let i=0;i<4;i++){ctx.beginPath(); ctx.moveTo(ox+64,oy+64); ctx.lineTo(ox+64+Math.cos(i*Math.PI/4)*14, oy+64+Math.sin(i*Math.PI/4)*14); ctx.stroke();} }
    }
    // vignette grime
    const g = ctx.createRadialGradient(256,256,80,256,256,360);
    g.addColorStop(0,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(0,0,0,0.22)');
    ctx.fillStyle=g; ctx.fillRect(0,0,512,512);
    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.colorSpace = SRGBColorSpace;
    t.minFilter = LinearMipmapLinearFilter;
    t.anisotropy = maxAniso;
    t.repeat.set(Math.ceil(SIZE_X / 4), Math.ceil(SIZE_Z / 4));
    return t;
  };
  const floorTex = makeHalloweenFloorTexture();

  const makeOldWallTexture = () => {
    const c = document.createElement('canvas'); c.width = 1024; c.height = 1024;
    const ctx = c.getContext('2d')!;
    // aged plaster base
    const base = ctx.createLinearGradient(0,0,0,1024);
    base.addColorStop(0,'#8f8475'); base.addColorStop(0.7,'#7f7466'); base.addColorStop(1,'#6b6156');
    ctx.fillStyle = base; ctx.fillRect(0,0,1024,1024);

    // noisy plaster grain (reduced for faster startup)
    for (let i=0;i<2500;i++) {
      const x=Math.random()*1024, y=Math.random()*1024;
      const v = 90 + Math.floor(Math.random()*50);
      const a = 0.03 + Math.random()*0.05;
      ctx.fillStyle = `rgba(${v},${v-10},${v-20},${a})`;
      ctx.fillRect(x,y,1 + (i%2),1 + ((i>>1)%2));
    }

    // water damage / stains
    for (let i=0;i<28;i++) {
      const x=Math.random()*1024, y=Math.random()*700, r=80+Math.random()*180;
      const g=ctx.createRadialGradient(x,y,10,x,y,r);
      g.addColorStop(0,`rgba(55,40,28,${0.10+Math.random()*0.12})`);
      g.addColorStop(0.6,`rgba(75,55,35,${0.05+Math.random()*0.06})`);
      g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g; ctx.fillRect(0,0,1024,1024);
    }

    // peeling paint patches revealing underlayer
    for (let i=0;i<14;i++) {
      const x=Math.random()*1024, y=Math.random()*1024, w=70+Math.random()*160, h=45+Math.random()*120;
      ctx.save();
      ctx.translate(x,y); ctx.rotate((Math.random()-0.5)*0.5);
      ctx.fillStyle = `rgba(110,92,74,${0.18+Math.random()*0.12})`;
      ctx.beginPath();
      ctx.moveTo(-w/2, -h/4);
      ctx.bezierCurveTo(-w/2,-h/2, -w/4,-h/2, 0,-h/2);
      ctx.bezierCurveTo(w/3,-h/2, w/2,-h/3, w/2,0);
      ctx.bezierCurveTo(w/2,h/3, w/3,h/2, 0,h/2);
      ctx.bezierCurveTo(-w/3,h/2, -w/2,h/3, -w/2,0);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle='rgba(45,32,22,0.22)'; ctx.lineWidth=2; ctx.stroke();
      ctx.restore();
    }

    // cracks
    ctx.strokeStyle='rgba(35,25,18,0.45)'; ctx.lineCap='round';
    for (let i=0;i<28;i++) {
      let x=Math.random()*1024, y=Math.random()*1024;
      ctx.lineWidth = 0.8 + Math.random()*1.8;
      ctx.beginPath(); ctx.moveTo(x,y);
      const steps=7+Math.floor(Math.random()*10);
      for(let s=0;s<steps;s++){ x += (Math.random()-0.5)*35; y += 12+Math.random()*28; ctx.lineTo(x,y); if(Math.random()<0.25){ ctx.stroke(); ctx.beginPath(); ctx.moveTo(x,y); } }
      ctx.stroke();
    }

    // grime near bottom
    const grime = ctx.createLinearGradient(0,700,0,1024);
    grime.addColorStop(0,'rgba(30,20,12,0)');
    grime.addColorStop(1,'rgba(25,16,10,0.28)');
    ctx.fillStyle = grime; ctx.fillRect(0,0,1024,1024);

    // faint mold spots
    for (let i=0;i<40;i++) {
      const x=Math.random()*1024, y=500+Math.random()*500, r=6+Math.random()*18;
      ctx.fillStyle=`rgba(70,80,55,${0.04+Math.random()*0.06})`;
      ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    }

    const t = new THREE.CanvasTexture(c);
    t.wrapS = t.wrapT = RepeatWrapping;
    t.colorSpace = SRGBColorSpace;
    t.minFilter = LinearMipmapLinearFilter;
    t.anisotropy = maxAniso;
    t.repeat.set(2, 1);
    return t;
  };
  const wallTex = makeOldWallTexture();

  const floorMat = new MeshStandardMaterial({ map: floorTex, roughness: 0.35, metalness: 0.08 });
  const wallMat  = new MeshStandardMaterial({ map: wallTex, color: 0xd2c2b0, roughness: 0.96, metalness: 0.0, side: DoubleSide });
  const ceilMat  = new MeshStandardMaterial({ color: 0xffffff, roughness: 1.0, metalness: 0.0, side: DoubleSide });

  // Trim / decor materials
  const railMat  = new THREE.MeshStandardMaterial({ color: 0x2b2b2b, roughness: 0.6, metalness: 0.0 });
  const trimMat  = new THREE.MeshStandardMaterial({ color: 0xededed, roughness: 0.85, metalness: 0.0 }); // picture rail
  const sconceMat = new MeshStandardMaterial({ color: 0x2a1a12, roughness: 0.7, metalness: 0.25, emissive: 0x1a0800, emissiveIntensity: 0.2 })
  const cofferMat = new MeshStandardMaterial({ color: 0xf0f2f5, roughness: 0.95, metalness: 0.0 })
  const cofferInsetMat = new MeshStandardMaterial({ color: 0xe7eaee, roughness: 1.0, metalness: 0.0 })
  

  // -----------------------------
  // Single floor covering everything
  // -----------------------------
  const floor = new Mesh(new PlaneGeometry(SIZE_X, SIZE_Z), floorMat);
  floor.rotation.x = -Math.PI / 2;
  floor.position.set((MIN_X + MAX_X)/2, 0, (MIN_Z + MAX_Z)/2);
  floor.receiveShadow = true;
  scene.add(floor);

  // Constants for decor
  const BASEBOARD_H = 0.16
  const BASEBOARD_T = 0.04
  const RAIL_H      = 2.15  // height of picture rail
  const RAIL_T      = 0.03
  const RAIL_W      = 0.06
  const SCONCE_SPACING = 6.0
  const SCONCE_OFF    = 0.08 // how far out from wall

  type SegX = Extract<WallSeg,{kind:'X'}>;
  type SegZ = Extract<WallSeg,{kind:'Z'}>;

  // Collect all repeated geometry transforms; flush to InstancedMesh after scene is built.
  const cofferBeamInstances: Array<{px:number;py:number;pz:number;sx:number;sy:number;sz:number}> = [];
  // Collect trim transforms; flush to InstancedMesh after all walls are built.
  // Each entry: { px, py, pz, sx, sy, sz } — position + scale (rotation always 0)
  const trimInstances:  Array<{px:number;py:number;pz:number;sx:number;sy:number;sz:number}> = [];
  const railInstances:  Array<{px:number;py:number;pz:number;sx:number;sy:number;sz:number}> = [];
  const sconceInstances:Array<{px:number;py:number;pz:number;sx:number;sy:number;sz:number}> = [];
  const sconceLights: PointLight[] = [];

  function addTrimForSegX(seg: SegX) {
    const len = seg.x1 - seg.x0;
    const cx  = (seg.x0+seg.x1)/2;
    trimInstances.push({ px: cx, py: BASEBOARD_H/2,  pz: seg.z + (seg.nZ>0?BASEBOARD_T/2:-BASEBOARD_T/2), sx: len, sy: BASEBOARD_H, sz: BASEBOARD_T });
    railInstances.push({ px: cx, py: RAIL_H,          pz: seg.z + (seg.nZ>0?RAIL_T/2:-RAIL_T/2),           sx: len, sy: RAIL_W,      sz: RAIL_T      });
  }

  function addTrimForSegZ(seg: SegZ) {
    const len = seg.z1 - seg.z0;
    const cz  = (seg.z0+seg.z1)/2;
    trimInstances.push({ px: seg.x + (seg.nX>0?BASEBOARD_T/2:-BASEBOARD_T/2), py: BASEBOARD_H/2, pz: cz, sx: BASEBOARD_T, sy: BASEBOARD_H, sz: len });
    railInstances.push({ px: seg.x + (seg.nX>0?RAIL_T/2:-RAIL_T/2),           py: RAIL_H,        pz: cz, sx: RAIL_T,      sy: RAIL_W,      sz: len });
  }

  /** Build one InstancedMesh from a list of axis-aligned box transforms */
  function flushBoxInstances(
    instances: Array<{px:number;py:number;pz:number;sx:number;sy:number;sz:number}>,
    mat: THREE.Material
  ) {
    if (instances.length === 0) return;
    // Use a 1×1×1 box; scale each instance to the right size via matrix
    const geo  = new BoxGeometry(1, 1, 1);
    const mesh = new InstancedMesh(geo, mat, instances.length);
    mesh.castShadow   = false;
    mesh.receiveShadow = false;
    const m = new Matrix4();
    instances.forEach((inst, i) => {
      m.makeScale(inst.sx, inst.sy, inst.sz);
      m.setPosition(inst.px, inst.py, inst.pz);
      mesh.setMatrixAt(i, m);
    });
    mesh.instanceMatrix.needsUpdate = true;
    scene.add(mesh);
  }

  function addSconcesForSegX(seg: SegX) {
    const len = seg.x1 - seg.x0
    if (len < 3.0) return
    const count = Math.max(1, Math.floor(len / SCONCE_SPACING))
    for (let i=0;i<count;i++){
      const t = (count===1)?0.5:(i+1)/(count+1)
      const x = seg.x0 + t*len
      const z = seg.z + (seg.nZ>0 ? SCONCE_OFF : -SCONCE_OFF)
      sconceInstances.push({ px: x, py: 2.05, pz: z, sx: 0.18, sy: 0.28, sz: 0.06 });
      const lamp = new PointLight(0xff5a1f, 0.65, 7.0, 2.0)
      lamp.position.set(x, 2.15, seg.z + (seg.nZ>0 ? 0.18 : -0.18))
      lamp.userData.baseIntensity = 0.65; lamp.userData.flickerPhase = Math.random()*Math.PI*2;
      scene.add(lamp); sconceLights.push(lamp);
      const flame = new Mesh(new THREE.ConeGeometry(0.05, 0.12, 8), new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.9 }));
      flame.position.set(x, 2.18, seg.z + (seg.nZ>0 ? 0.1 : -0.1));
      scene.add(flame);
    }
  }

  function addSconcesForSegZ(seg: SegZ) {
    const len = seg.z1 - seg.z0
    if (len < 3.0) return
    const count = Math.max(1, Math.floor(len / SCONCE_SPACING))
    for (let i=0;i<count;i++){
      const t = (count===1)?0.5:(i+1)/(count+1)
      const z = seg.z0 + t*len
      const x = seg.x + (seg.nX>0 ? SCONCE_OFF : -SCONCE_OFF)
      sconceInstances.push({ px: x, py: 2.05, pz: z, sx: 0.06, sy: 0.28, sz: 0.18 });
      const lamp = new PointLight(0xff5a1f, 0.65, 7.0, 2.0)
      lamp.position.set(seg.x + (seg.nX>0 ? 0.18 : -0.18), 2.15, z)
      lamp.userData.baseIntensity = 0.65; lamp.userData.flickerPhase = Math.random()*Math.PI*2;
      scene.add(lamp); sconceLights.push(lamp);
      const flame = new Mesh(new THREE.ConeGeometry(0.05, 0.12, 8), new THREE.MeshBasicMaterial({ color: 0xff7a1a, transparent: true, opacity: 0.9 }));
      flame.position.set(seg.x + (seg.nX>0 ? 0.1 : -0.1), 2.18, z);
      scene.add(flame);
    }
  }

  function addCofferedCeiling(rect:{x0:number;x1:number;z0:number;z1:number}) {
    const width  = rect.x1-rect.x0
    const depth  = rect.z1-rect.z0
    const nx = Math.max(2, Math.floor(width / 6))   // number of coffers across
    const nz = Math.max(2, Math.floor(depth / 6))
    const gap = 0.15
    const beamT = 0.06

    for (let ix=0; ix<nx; ix++){
      for (let iz=0; iz<nz; iz++){
        const x0 = rect.x0 + (ix+0)*width/nx + gap
        const x1 = rect.x0 + (ix+1)*width/nx - gap
        const z0 = rect.z0 + (iz+0)*depth/nz + gap
        const z1 = rect.z0 + (iz+1)*depth/nz - gap
        const cx = (x0+x1)/2, cz=(z0+z1)/2
        const w = x1-x0, d = z1-z0

        // Collect coffer beam instances instead of individual Meshes
        cofferBeamInstances.push(
          { px: cx, py: H - beamT/2, pz: z0, sx: w,     sy: beamT, sz: beamT },
          { px: cx, py: H - beamT/2, pz: z1, sx: w,     sy: beamT, sz: beamT },
          { px: x0, py: H - beamT/2, pz: cz, sx: beamT, sy: beamT, sz: d     },
          { px: x1, py: H - beamT/2, pz: cz, sx: beamT, sy: beamT, sz: d     }
        );
        // inset panel (one mesh per panel is fine — PlaneGeometry is very cheap)
        const inset = new Mesh(new PlaneGeometry(w-0.06, d-0.06), cofferInsetMat)
        inset.rotation.x = Math.PI/2
        inset.position.set(cx, H - 0.09, cz)
        scene.add(inset)
      }
    }
  }

  /** Add two horizontal strips (picture rail near the top and chair rail mid-wall)
   *  on the *interior* face of a wall segment.
   *  axis: 'X'  → wall runs along X (faces +/-Z)
   *        'Z'  → wall runs along Z (faces +/-X)
   */
  // addWallStrips: feeds instance arrays instead of creating individual Meshes
  function addWallStrips(
    _scene: THREE.Scene,
    axis: 'X' | 'Z',
    len: number,
    faceNormal: 1 | -1,
    center: THREE.Vector3,
    H: number,
    WALL_T: number
  ) {
    const stripH   = 0.06;
    const protrude = 0.012;
    const yPicture = H - 0.22;
    const yChair   = 1.10;

    const pushStrip = (
      y: number,
      arr: Array<{px:number;py:number;pz:number;sx:number;sy:number;sz:number}>
    ) => {
      if (axis === 'X') {
        arr.push({ px: center.x, py: y,
          pz: center.z + faceNormal * (WALL_T/2 + protrude/2),
          sx: len, sy: stripH, sz: WALL_T + protrude*2 });
      } else {
        arr.push({ px: center.x + faceNormal * (WALL_T/2 + protrude/2), py: y,
          pz: center.z,
          sx: WALL_T + protrude*2, sy: stripH, sz: len });
      }
    };

    pushStrip(yPicture, trimInstances);
    pushStrip(yChair,   railInstances);
  }

  // -----------------------------
  // Helpers to add mesh walls and record colliders & hangable segments
  // -----------------------------
  const colliders: RectXZ[] = [];
  const segs: WallSeg[] = [];

  const addWallX = (
    z: number,
    x0: number,
    x1: number,
    normalToward: 1 | -1,
    leaveDoorAt?: number
  ) => {
    const len = x1 - x0;
    if (leaveDoorAt !== undefined) {
      const d0 = leaveDoorAt - DOOR_W/2;
      const d1 = leaveDoorAt + DOOR_W/2;
      if (d0 > x0 + 0.01) addWallX(z, x0, d0, normalToward);
      if (x1 > d1 + 0.01) addWallX(z, d1, x1, normalToward);
      return;
    }

    const cx = (x0 + x1) / 2;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(len, H, WALL_T), wallMat);
    wall.position.set(cx, H/2, z + (WALL_T/2) * normalToward);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);

    // add decor strips on the interior face
    addWallStrips(
      scene,
      'X',
      len,
      normalToward,
      new THREE.Vector3(cx, H/2, z),
      H,
      WALL_T
    );

    // collider (unchanged)
    colliders.push({
      minX: cx - len/2,
      maxX: cx + len/2,
      minZ: z + (normalToward > 0 ? 0 : -WALL_T),
      maxZ: z + (normalToward > 0 ? WALL_T : 0),
    });

    // hangable segment (unchanged)
    segs.push({ kind: 'X', z: z + normalToward * (WALL_T/2), x0, x1, nZ: normalToward });
  };


  const addWallZ = (
    x: number,
    z0: number,
    z1: number,
    normalToward: 1 | -1,
    leaveDoorAt?: number
  ) => {
    const len = z1 - z0;
    if (leaveDoorAt !== undefined) {
      const d0 = leaveDoorAt - DOOR_W/2;
      const d1 = leaveDoorAt + DOOR_W/2;
      if (d0 > z0 + 0.01) addWallZ(x, z0, d0, normalToward);
      if (z1 > d1 + 0.01) addWallZ(x, d1, z1, normalToward);
      return;
    }

    const cz = (z0 + z1) / 2;
    const wall = new THREE.Mesh(new THREE.BoxGeometry(WALL_T, H, len), wallMat);
    wall.position.set(x + (WALL_T/2) * normalToward, H/2, cz);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);

    // add decor strips on the interior face
    addWallStrips(
      scene,
      'Z',
      len,
      normalToward,
      new THREE.Vector3(x, H/2, cz),
      H,
      WALL_T
    );

    // collider (unchanged)
    colliders.push({
      minX: x + (normalToward > 0 ? 0 : -WALL_T),
      maxX: x + (normalToward > 0 ? WALL_T : 0),
      minZ: cz - len/2,
      maxZ: cz + len/2,
    });

    // hangable segment (unchanged)
    segs.push({ kind: 'Z', x: x + normalToward * (WALL_T/2), z0, z1, nX: normalToward });
  };

  const addCeilingForRect = (r: {x0:number;x1:number;z0:number;z1:number}) => {
    const c = new Mesh(new PlaneGeometry(r.x1 - r.x0, r.z1 - r.z0), ceilMat);
    c.rotation.x = Math.PI/2;
    c.position.set((r.x0+r.x1)/2, H, (r.z0+r.z1)/2);
    scene.add(c);
  };


  // -----------------------------
  // Build rooms with doorways and dividers
  // -----------------------------
  // Atrium outer
  addWallX(R_ATRIUM.z0, R_ATRIUM.x0, R_ATRIUM.x1, +1, 0);                   // south, doorway center 0
  addWallX(R_ATRIUM.z1, R_ATRIUM.x0, R_ATRIUM.x1, -1, 0);                   // north, doorway to North gallery
  addWallZ(R_ATRIUM.x0, R_ATRIUM.z0, R_ATRIUM.z1, +1, 0);                   // west, doorway to West
  addWallZ(R_ATRIUM.x1, R_ATRIUM.z0, R_ATRIUM.z1, -1, 0);                   // east, doorway to East

  // Atrium internal dividers (islands / corridor cuts)
  addWallX((R_ATRIUM.z0+R_ATRIUM.z1)/2 - 2.0, R_ATRIUM.x0+2, R_ATRIUM.x1-2, +1); // mid-span
  addWallZ((R_ATRIUM.x0+R_ATRIUM.x1)/2 - 4.0, R_ATRIUM.z0+2, R_ATRIUM.z1-2, +1); // cross

  addCeilingForRect(R_ATRIUM);

  // North gallery (front)
  addWallX(R_NORTH.z0, R_NORTH.x0, R_NORTH.x1, +1, 0);          // connects back to atrium
  addWallX(R_NORTH.z1, R_NORTH.x0, R_NORTH.x1, -1);             // far end
  addWallZ(R_NORTH.x0, R_NORTH.z0, R_NORTH.z1, +1);             // west
  addWallZ(R_NORTH.x1, R_NORTH.z0, R_NORTH.z1, -1);             // east
  // two small zig-zag dividers inside North
  addWallX(R_NORTH.z0 + 4.0, R_NORTH.x0 + 2.0, R_NORTH.x1 - 6.0, +1);
  addWallZ(R_NORTH.x1 - 6.0, R_NORTH.z0 + 4.0, R_NORTH.z1 - 2.0, -1);

  addCeilingForRect(R_NORTH);

  // East gallery (right)
  addWallZ(R_EAST.x0, R_EAST.z0, R_EAST.z1, +1, 0);             // connects back to atrium
  addWallZ(R_EAST.x1, R_EAST.z0, R_EAST.z1, -1);                // far end
  addWallX(R_EAST.z0, R_EAST.x0, R_EAST.x1, +1);
  addWallX(R_EAST.z1, R_EAST.x0, R_EAST.x1, -1);
  // short divider
  addWallX((R_EAST.z0+R_EAST.z1)/2, R_EAST.x0 + 2.0, R_EAST.x1 - 2.0, +1);

  addCeilingForRect(R_EAST);

  // West gallery (left)
  addWallZ(R_WEST.x1, R_WEST.z0, R_WEST.z1, -1, 0);             // connects back to atrium
  addWallZ(R_WEST.x0, R_WEST.z0, R_WEST.z1, +1);                // far end
  addWallX(R_WEST.z0, R_WEST.x0, R_WEST.x1, +1);
  addWallX(R_WEST.z1, R_WEST.x0, R_WEST.x1, -1);
  // two little islands
  addWallZ((R_WEST.x0+R_WEST.x1)/2, R_WEST.z0+2.0, R_WEST.z1-2.0, +1);
  addWallX((R_WEST.z0+R_WEST.z1)/2 - 2.0, R_WEST.x0+2.0, R_WEST.x1-2.0, +1);

  addCeilingForRect(R_WEST);

  addCofferedCeiling(R_ATRIUM)
  addCofferedCeiling(R_NORTH)
  addCofferedCeiling(R_EAST)
  addCofferedCeiling(R_WEST)

  // -----------------------------
  // Section rectangles (centers used for tech objects)
  // Match your own divider positions from above
  // -----------------------------
  const sections: Array<{x0:number;x1:number;z0:number;z1:number}> = [];

  // === Atrium split by the two dividers you already add ===
  const ATR_MID_Z = (R_ATRIUM.z0 + R_ATRIUM.z1) / 2 - 2.0;
  const ATR_MID_X = (R_ATRIUM.x0 + R_ATRIUM.x1) / 2 - 4.0;
  sections.push(
    { x0: R_ATRIUM.x0, x1: ATR_MID_X, z0: R_ATRIUM.z0, z1: ATR_MID_Z }, // SW
    { x0: ATR_MID_X,   x1: R_ATRIUM.x1, z0: R_ATRIUM.z0, z1: ATR_MID_Z }, // SE
    { x0: R_ATRIUM.x0, x1: ATR_MID_X, z0: ATR_MID_Z,     z1: R_ATRIUM.z1 }, // NW
    { x0: ATR_MID_X,   x1: R_ATRIUM.x1, z0: ATR_MID_Z,   z1: R_ATRIUM.z1 }  // NE
  );

  // === North gallery: you added a horizontal (z0+4) and a vertical (x1-6) divider ===
  const N_DIV_Z = R_NORTH.z0 + 4.0;
  const N_DIV_X = R_NORTH.x1 - 6.0;
  sections.push(
    { x0: R_NORTH.x0, x1: N_DIV_X, z0: R_NORTH.z0, z1: N_DIV_Z },   // near-left
    { x0: N_DIV_X,   x1: R_NORTH.x1, z0: R_NORTH.z0, z1: R_NORTH.z1 }, // right strip
    { x0: R_NORTH.x0, x1: N_DIV_X, z0: N_DIV_Z, z1: R_NORTH.z1 }    // far-left
  );

  // === East gallery: single horizontal divider at mid z ===
  const E_MID_Z = (R_EAST.z0 + R_EAST.z1) * 0.5;
  sections.push(
    { x0: R_EAST.x0, x1: R_EAST.x1, z0: R_EAST.z0, z1: E_MID_Z },
    { x0: R_EAST.x0, x1: R_EAST.x1, z0: E_MID_Z,   z1: R_EAST.z1 }
  );

  // === West gallery: one central vertical + one horizontal divider ===
  const W_MID_X = (R_WEST.x0 + R_WEST.x1) * 0.5;
  const W_MID_Z = (R_WEST.z0 + R_WEST.z1) * 0.5;
  sections.push(
    { x0: R_WEST.x0, x1: W_MID_X, z0: R_WEST.z0, z1: W_MID_Z },
    { x0: W_MID_X,   x1: R_WEST.x1, z0: R_WEST.z0, z1: W_MID_Z },
    { x0: R_WEST.x0, x1: R_WEST.x1, z0: W_MID_Z,   z1: R_WEST.z1 }
  );

  // Proximity points for plaque + minimap (populated by tech object loader & frame hangers)
  const proximityPoints: ProximityPoint[] = [];

  // Tech object spotlights — collected here so main.ts can lerp them for day/night
  const techLights: SpotLight[] = [];

  // Place dead technology objects at all section centers
  const techObjects = addTechObjectsAtSectionCenters(scene, sections, proximityPoints, techLights);


  // -----------------------------
  // Lighting (day mode defaults)
  // -----------------------------
  const amb  = new AmbientLight(0xffffff, 0.65);
  const hemi = new HemisphereLight(0xffffff, 0xd1d5db, 0.85);
  const sun  = new DirectionalLight(0xffffff, 0.75);
  sun.position.set(6, H, 2);
  sun.castShadow = true;
  scene.add(amb, hemi, sun, sun.target);

  // 4 warm painting-wash PointLights — one per room, at picture-rail height.
  // Covers all frames in a room without needing one light per frame.
  // Intensity 0 in day (ambient is enough), ramped up in night mode.
  const roomCentres = [
    { x: (R_ATRIUM.x0+R_ATRIUM.x1)/2, z: (R_ATRIUM.z0+R_ATRIUM.z1)/2 },
    { x: (R_NORTH.x0 +R_NORTH.x1) /2, z: (R_NORTH.z0 +R_NORTH.z1) /2 },
    { x: (R_EAST.x0  +R_EAST.x1)  /2, z: (R_EAST.z0  +R_EAST.z1)  /2 },
    { x: (R_WEST.x0  +R_WEST.x1)  /2, z: (R_WEST.z0  +R_WEST.z1)  /2 },
  ];
  const pictureWashLights: PointLight[] = roomCentres.map(rc => {
    const pl = new PointLight(0xffb366, 0.0, 28, 1.5);
    pl.position.set(rc.x, 2.2, rc.z);
    scene.add(pl);
    return pl;
  });

  // Single warm candle-tone fill for night atmosphere
  const nightFill = new PointLight(0xff9944, 0.0, 60);
  nightFill.position.set(0, H * 0.6, 0);
  scene.add(nightFill);

  // -----------------------------
  // Painting placement (fills every wall segment)
  // -----------------------------
  const frames: ArtworkMeta[] = [...opts.artworks]; // copy
  const frameObjects: Frame[] = []; // Track Frame objects for clicking
  let idx = 0;

  const hangOnSegX = (seg: Extract<WallSeg, {kind:'X'}>) => {
    const usable = (seg.x1 - seg.x0) - 2 * (CAP_MARGIN + HALF_W);
    if (usable <= 0) return;

    const count = Math.floor(usable / SPACING) + 1;
    const startX = seg.x0 + CAP_MARGIN + HALF_W;
    const endX   = seg.x1 - CAP_MARGIN - HALF_W;

    for (let i = 0; i < count && idx < frames.length; i++) {
      const t = (count === 1) ? 0.5 : i / (count - 1);
      const x = startX + t * (endX - startX);
      const z = seg.z + (seg.nZ > 0 ?  WALL_GAP : -WALL_GAP);

      // ---- Corner collision check ----
      const hitWall = segs.some((other) => {
        if (other.kind === 'Z') {
          const nearX = Math.abs(other.x - x) < HALF_W + 0.05;
          const insideZ = z >= other.z0 - 0.05 && z <= other.z1 + 0.05;
          return nearX && insideZ;
        }
        return false;
      });
      if (hitWall) continue;
      // --------------------------------

      const meta = frames[idx++];
      const f = new Frame(meta, `${opts.imagesBase}/${meta.file}`, FRAME_W);
      f.position.set(x, 1.6, z);
      f.rotation.y = (seg.nZ > 0) ? 0 : Math.PI;
      f.userData.artworkMeta = meta; // Store metadata for click detection
      scene.add(f);
      frameObjects.push(f);

      proximityPoints.push({
        x, z,
        label: meta.title || meta.file,
        sublabel: meta.author,
        kind: 'artwork',
      });
    }
  };

  const hangOnSegZ = (seg: Extract<WallSeg, {kind:'Z'}>) => {
    const usable = (seg.z1 - seg.z0) - 2 * (CAP_MARGIN + HALF_W);
    if (usable <= 0) return;

    const count = Math.floor(usable / SPACING) + 1;
    const startZ = seg.z0 + CAP_MARGIN + HALF_W;
    const endZ   = seg.z1 - CAP_MARGIN - HALF_W;

    for (let i = 0; i < count && idx < frames.length; i++) {
      const t = (count === 1) ? 0.5 : i / (count - 1);
      const z = startZ + t * (endZ - startZ);
      const x = seg.x + (seg.nX > 0 ?  WALL_GAP : -WALL_GAP);

      // ---- Corner collision check ----
      const hitWall = segs.some((other) => {
        if (other.kind === 'X') {
          const nearZ = Math.abs(other.z - z) < HALF_W + 0.05;
          const insideX = x >= other.x0 - 0.05 && x <= other.x1 + 0.05;
          return nearZ && insideX;
        }
        return false;
      });
      if (hitWall) continue;
      // --------------------------------

      const meta = frames[idx++];
      const f = new Frame(meta, `${opts.imagesBase}/${meta.file}`, FRAME_W);
      f.position.set(x, 1.6, z);
      f.rotation.y = (seg.nX > 0) ? Math.PI/2 : -Math.PI/2;
      f.userData.artworkMeta = meta; // Store metadata for click detection
      scene.add(f);
      frameObjects.push(f);

      proximityPoints.push({
        x, z,
        label: meta.title || meta.file,
        sublabel: meta.author,
        kind: 'artwork',
      });
    }
  };

  // Already appended in “room construction” order; just iterate
  for (const seg of segs) {
    if (idx >= frames.length) break;
    if (seg.kind === 'X') hangOnSegX(seg); else hangOnSegZ(seg);
  }

  // -----------------------------
  // Bounds (keep player inside)
  // -----------------------------
  const bounds: Bounds = {
    minX: MIN_X + 0.6,
    maxX: MAX_X - 0.6,
    minY: 0.9,
    maxY: H - 0.4,
    minZ: MIN_Z + 0.6,
    maxZ: MAX_Z - 0.6,
  };

  const suggestedSpawn = new Vector3((R_ATRIUM.x0+R_ATRIUM.x1)/2 - 6, 1.6, (R_ATRIUM.z0+R_ATRIUM.z1)/2);

  // ── Flush all instanced geometry (trim, rails, sconce backs, coffer beams) ──
  // All walls, ceilings and trim loops are finished — build the InstancedMeshes now.
  for (const seg of segs) {
    if (seg.kind === 'X') { addTrimForSegX(seg as SegX); addSconcesForSegX(seg as SegX); }
    else                  { addTrimForSegZ(seg as SegZ); addSconcesForSegZ(seg as SegZ); }
  }
  flushBoxInstances(trimInstances,        trimMat);
  flushBoxInstances(railInstances,        railMat);
  flushBoxInstances(sconceInstances,      sconceMat);
  flushBoxInstances(cofferBeamInstances,  cofferMat);

  // Room rectangles for minimap rendering
  const rooms = [R_ATRIUM, R_NORTH, R_EAST, R_WEST];

  // Halloween decorations (ghosts, pumpkins, decals)
  const { ghosts, tickables } = addHalloweenDecor(scene, bounds, H);
  // Flicker sconce lamps for horror mood
  sconceLights.forEach((l) => {
    const base = (l.userData.baseIntensity as number) || 0.65;
    const phase = (l.userData.flickerPhase as number) || 0;
    tickables.push({ tick: (t: number) => { l.intensity = base * (0.72 + Math.sin(t*0.002 + phase)*0.18 + (Math.random()<0.02 ? -0.4 : 0)); } });
  });

  // Expose lighting + scene refs so main.ts can drive the day/night toggle
  const lightingRefs = { scene, amb, hemi, sun, nightFill, techLights, pictureWashLights };

  // Your code adds objects directly to `scene`, so we return an empty Group for API parity.
  return { root: new Group(), suggestedSpawn, bounds, colliders, proximityPoints, rooms, lightingRefs, frames: frameObjects, techObjects, ghosts, tickables };
}