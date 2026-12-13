import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { isConfiguredChannelUrl } from '../utils/channels';

export interface ChuMillJarViewerOptions {
  container: HTMLElement;
  glbUrl: string;
  initialAutoRotate: boolean;
  prefersReducedMotion: boolean;
  onReady: (source: 'glb' | 'procedural') => void;
  onError: (reason: string) => void;
}

export interface ChuMillJarViewerController {
  setAutoRotate: (enabled: boolean) => void;
  resetCamera: () => void;
  dispose: () => void;
  isSoftwareRenderer: () => boolean;
}

// Pre-allocated scratch helpers outside render loop
const _defaultCamPos = new THREE.Vector3(0, 1.05, 4.15);
const _defaultTarget = new THREE.Vector3(0, -0.22, 0);
const _boxSize = new THREE.Vector3();
const _boxCenter = new THREE.Vector3();

function detectSoftwareWebGL(): { supported: boolean; isSoftwareGl: boolean } {
  const probeCanvas = document.createElement('canvas');
  const gl =
    (probeCanvas.getContext('webgl2') as WebGL2RenderingContext | null) ||
    (probeCanvas.getContext('webgl') as WebGLRenderingContext | null);

  if (!gl) {
    return { supported: false, isSoftwareGl: true };
  }

  let gpu = '';
  try {
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    gpu = String(gl.getParameter(param) || '');
  } catch {
    gpu = '';
  } finally {
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  }

  const isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(
    gpu,
  );
  return { supported: true, isSoftwareGl };
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  if (ctx) {
    const gradient = ctx.createRadialGradient(128, 128, 18, 128, 128, 122);
    gradient.addColorStop(0, 'rgba(72, 39, 25, 0.28)');
    gradient.addColorStop(0.55, 'rgba(72, 39, 25, 0.11)');
    gradient.addColorStop(1, 'rgba(72, 39, 25, 0)');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 256, 256);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function drawCuteBee(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  scale: number,
  flip = false,
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  // Dashed trail
  ctx.strokeStyle = '#F6BE45';
  ctx.lineWidth = 3;
  ctx.setLineDash([6, 6]);
  ctx.beginPath();
  ctx.moveTo(-42, 16);
  ctx.quadraticCurveTo(-24, 24, -14, 10);
  ctx.stroke();
  ctx.setLineDash([]);

  // Wings
  ctx.fillStyle = '#FFFFFF';
  ctx.strokeStyle = '#E6A82E';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(-4, -14, 10, 14, -0.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(8, -12, 9, 12, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Body
  ctx.fillStyle = '#F6BE45';
  ctx.strokeStyle = '#D99316';
  ctx.beginPath();
  ctx.ellipse(2, 4, 18, 13, -0.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Stripes
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(-5, -7);
  ctx.lineTo(-3, 15);
  ctx.moveTo(4, -7);
  ctx.lineTo(6, 15);
  ctx.stroke();

  ctx.restore();
}

/**
 * สร้าง Texture ฉลากพันรอบกระปุก โดยอ้างอิงเฉพาะด้านหน้าตามภาพผลิตภัณฑ์จริง
 * และคงด้านหลังเป็นพื้นผิวสีครีมอ่อนเรียบสะอาด (ไม่สร้างรายละเอียดฉลากด้านหลังขึ้นมาเอง)
 */
function createChuMillLabelTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const width = 2048;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Base Cream Yellow wraparound label
    ctx.fillStyle = '#FFF2BE';
    ctx.fillRect(0, 0, width, height);

    // Front face centered around u = 0.5 (x = 1024)
    const cx = width * 0.5;

    // Pink & Honey decorative shapes on the front label arc (matching reference jar photo)
    ctx.fillStyle = '#F15B98';
    ctx.beginPath();
    ctx.arc(cx - 275, 445, 72, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx + 255, 435, 76, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(cx + 280, 68, 120, 65, -0.15, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx - 335, 75, 45, 0, Math.PI * 2);
    ctx.fill();

    // Honey gold dots
    ctx.fillStyle = '#F6BE45';
    ctx.beginPath();
    ctx.arc(cx - 340, 295, 58, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx + 225, 118, 20, 0, Math.PI * 2);
    ctx.fill();

    // Cute bees on front-left and front-right
    drawCuteBee(ctx, cx - 355, 195, 1.0, false);
    drawCuteBee(ctx, cx + 315, 290, 1.05, true);

    // Subtle tiny black dots cluster
    ctx.fillStyle = '#482719';
    const dotCoords = [
      [-235, 108],
      [-218, 104],
      [-226, 122],
      [-208, 120],
      [-245, 126],
      [152, 82],
      [164, 92],
    ];
    for (const [dx, dy] of dotCoords) {
      ctx.beginPath();
      ctx.arc(cx + dx, dy, 3.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // ChuMill Brand Title on front center
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F15B98';
    ctx.font = '600 88px "Mitr", "Prompt", sans-serif';
    ctx.fillText('ChuMill', cx - 6, 162);

    // Pink underline beneath ChuMill
    ctx.strokeStyle = '#F15B98';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 125, 182);
    ctx.lineTo(cx + 125, 182);
    ctx.stroke();

    // Sparkle next to ChuMill
    ctx.strokeStyle = '#F15B98';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx + 172, 112);
    ctx.lineTo(cx + 172, 138);
    ctx.moveTo(cx + 159, 125);
    ctx.lineTo(cx + 185, 125);
    ctx.stroke();

    // English Product Name
    ctx.fillStyle = '#F15B98';
    ctx.font = 'italic 600 48px "Prompt", sans-serif';
    ctx.fillText('Mochi Honey', cx, 246);
    ctx.fillText('Vanilla Scrub', cx, 296);

    // Thai Product Name
    ctx.fillStyle = '#482719';
    ctx.font = '500 32px "Prompt", sans-serif';
    ctx.fillText('โมจิ ฮันนี่ วานิลลา สครับ', cx, 354);

    // Volume text matching jar
    ctx.fillStyle = '#482719';
    ctx.font = '500 28px "Prompt", sans-serif';
    ctx.fillText('300 ml', cx, 444);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

function createTopLidLabelTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#FFF2BE';
    ctx.fillRect(0, 0, size, size);

    // Subtle edge pink accent
    ctx.fillStyle = '#F15B98';
    ctx.beginPath();
    ctx.arc(385, 120, 62, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#F6BE45';
    ctx.beginPath();
    ctx.arc(118, 375, 48, 0, Math.PI * 2);
    ctx.fill();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#F15B98';
    ctx.font = '600 66px "Mitr", "Prompt", sans-serif';
    ctx.fillText('ChuMill', 256, 224);

    ctx.fillStyle = '#F15B98';
    ctx.font = 'italic 600 34px "Prompt", sans-serif';
    ctx.fillText('Mochi Honey', 256, 276);
    ctx.fillText('Vanilla Scrub', 256, 316);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = maxAnisotropy;
  texture.needsUpdate = true;
  return texture;
}

/**
 * สร้างโมเดลกระปุก ChuMill Mochi Honey Vanilla Scrub แบบ Multi-Part (5 ส่วน)
 * อิงสัดส่วน สีฝาชมพูเงา ฐานกระปุกชมพู และฉลากสีครีมตามภาพอ้างอิงจริง
 */
function buildProceduralChuMillJar(maxAnisotropy: number): THREE.Group {
  const group = new THREE.Group();
  group.name = 'ChuMillJarGroup';

  // 1. Lower rounded pink jar base (LatheGeometry)
  const basePoints = [
    new THREE.Vector2(0.0, -0.76),
    new THREE.Vector2(0.84, -0.76),
    new THREE.Vector2(0.95, -0.73),
    new THREE.Vector2(1.03, -0.65),
    new THREE.Vector2(1.045, -0.52),
    new THREE.Vector2(1.045, 0.34),
    new THREE.Vector2(0.98, 0.36),
    new THREE.Vector2(0.0, 0.36),
  ];
  const baseGeo = new THREE.LatheGeometry(basePoints, 56);
  const baseMat = new THREE.MeshPhysicalMaterial({
    color: 0xf799be,
    roughness: 0.28,
    metalness: 0.02,
    clearcoat: 0.45,
    clearcoatRoughness: 0.22,
  });
  const baseMesh = new THREE.Mesh(baseGeo, baseMat);
  baseMesh.castShadow = true;
  baseMesh.receiveShadow = true;
  group.add(baseMesh);

  // 2. Wraparound Cream-Yellow Label Band (front label texture, clean rear)
  const labelTex = createChuMillLabelTexture(maxAnisotropy);
  const labelGeo = new THREE.CylinderGeometry(1.052, 1.052, 0.84, 56, 1, true);
  // Rotate so u = 0.5 faces +Z (front camera)
  labelGeo.rotateY(Math.PI);
  const labelMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: labelTex,
    roughness: 0.62,
    metalness: 0.0,
  });
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.y = -0.14;
  labelMesh.castShadow = true;
  labelMesh.receiveShadow = true;
  group.add(labelMesh);

  // 3. Glossy Pink Screw-On Lid (LatheGeometry with smooth bevel)
  const lidPoints = [
    new THREE.Vector2(0.0, 0.33),
    new THREE.Vector2(1.06, 0.33),
    new THREE.Vector2(1.09, 0.36),
    new THREE.Vector2(1.09, 0.72),
    new THREE.Vector2(1.06, 0.77),
    new THREE.Vector2(0.96, 0.8),
    new THREE.Vector2(0.0, 0.8),
  ];
  const lidGeo = new THREE.LatheGeometry(lidPoints, 56);
  const lidMat = new THREE.MeshPhysicalMaterial({
    color: 0xf584b1,
    roughness: 0.16,
    metalness: 0.03,
    clearcoat: 0.85,
    clearcoatRoughness: 0.12,
  });
  const lidMesh = new THREE.Mesh(lidGeo, lidMat);
  lidMesh.castShadow = true;
  lidMesh.receiveShadow = true;
  group.add(lidMesh);

  // 4. Collar Groove Seam Ring
  const collarGeo = new THREE.TorusGeometry(1.055, 0.014, 12, 56);
  collarGeo.rotateX(Math.PI / 2);
  const collarMat = new THREE.MeshStandardMaterial({
    color: 0xe6689b,
    roughness: 0.35,
    metalness: 0.04,
  });
  const collarMesh = new THREE.Mesh(collarGeo, collarMat);
  collarMesh.position.y = 0.33;
  group.add(collarMesh);

  // 5. Top Lid Sticker Disc (offset +0.004 to prevent Z-fighting)
  const topTex = createTopLidLabelTexture(maxAnisotropy);
  const topDiscGeo = new THREE.CircleGeometry(0.94, 48);
  topDiscGeo.rotateX(-Math.PI / 2);
  const topDiscMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    map: topTex,
    roughness: 0.55,
    metalness: 0.0,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -1,
  });
  const topDiscMesh = new THREE.Mesh(topDiscGeo, topDiscMat);
  topDiscMesh.position.y = 0.804;
  group.add(topDiscMesh);

  return group;
}

export function createChuMillJarViewer(
  options: ChuMillJarViewerOptions,
): ChuMillJarViewerController | null {
  const { container, glbUrl, initialAutoRotate, prefersReducedMotion, onReady, onError } =
    options;

  const { supported, isSoftwareGl } = detectSoftwareWebGL();
  if (!supported) {
    onError('WebGL is not supported on this device');
    return null;
  }

  const width = Math.max(container.clientWidth, 300);
  const height = Math.max(container.clientHeight, 320);

  const renderer = new THREE.WebGLRenderer({
    antialias: !isSoftwareGl,
    powerPreference: 'high-performance',
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.08;
  renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.shadowMap.enabled = !isSoftwareGl;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.domElement.style.display = 'block';
  renderer.domElement.style.width = '100%';
  renderer.domElement.style.height = '100%';
  renderer.domElement.style.touchAction = 'none';
  renderer.domElement.setAttribute(
    'aria-label',
    'โมเดล 3D ChuMill Mochi Honey Vanilla Scrub หมุนดูได้ 360 องศา',
  );
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0xfffdf5);
  scene.fog = new THREE.Fog(0xfffdf5, 9, 18);

  const pmremGenerator = new THREE.PMREMGenerator(renderer);
  const roomEnv = new RoomEnvironment();
  const envTexture = pmremGenerator.fromScene(roomEnv, 0.04).texture;
  scene.environment = envTexture;
  roomEnv.dispose();
  pmremGenerator.dispose();

  const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 40);
  camera.position.copy(_defaultCamPos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(_defaultTarget);
  controls.enablePan = false;
  controls.enableZoom = true;
  controls.minDistance = 2.4;
  controls.maxDistance = 5.8;
  controls.minPolarAngle = Math.PI * 0.18;
  controls.maxPolarAngle = Math.PI * 0.56;
  controls.enableDamping = !isSoftwareGl;
  controls.dampingFactor = 0.06;
  controls.autoRotateSpeed = 1.4;

  let autoRotateEnabled = initialAutoRotate && !prefersReducedMotion && !isSoftwareGl;
  controls.autoRotate = autoRotateEnabled;

  // Balanced Soft Studio Lighting
  const hemiLight = new THREE.HemisphereLight(0xf6f9ff, 0xf6e3b4, 0.95);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfff8e8, 1.35);
  keyLight.position.set(3.2, 5.2, 3.6);
  if (!isSoftwareGl) {
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 14;
    keyLight.shadow.camera.left = -2.4;
    keyLight.shadow.camera.right = 2.4;
    keyLight.shadow.camera.top = 2.4;
    keyLight.shadow.camera.bottom = -2.4;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.02;
  }
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xffd6e8, 0.68);
  rimLight.position.set(-3.4, 2.5, -2.8);
  scene.add(rimLight);

  // Soft Grounding Contact Shadow Disc
  const shadowTex = createContactShadowTexture();
  const shadowGeo = new THREE.CircleGeometry(1.45, 48);
  shadowGeo.rotateX(-Math.PI / 2);
  const shadowMat = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
  });
  const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
  shadowDisc.position.y = -0.775;
  scene.add(shadowDisc);

  let activeModelGroup: THREE.Object3D | null = null;
  let disposed = false;
  let frameId = 0;
  let renderBusy = false;
  let renderDirty = false;
  let resettingCamera = false;
  let lastTime = performance.now();

  function afterDraw(cb: () => void) {
    const gl = renderer.getContext() as WebGL2RenderingContext;
    if (typeof gl.fenceSync === 'function') {
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    } else {
      frameId = window.setTimeout(cb, 80);
    }
  }

  function stepResetCamera(delta: number) {
    if (!resettingCamera) return;
    if (isSoftwareGl || prefersReducedMotion) {
      camera.position.copy(_defaultCamPos);
      controls.target.copy(_defaultTarget);
      resettingCamera = false;
      return;
    }

    const lambda = 7.5;
    camera.position.x = THREE.MathUtils.damp(
      camera.position.x,
      _defaultCamPos.x,
      lambda,
      delta,
    );
    camera.position.y = THREE.MathUtils.damp(
      camera.position.y,
      _defaultCamPos.y,
      lambda,
      delta,
    );
    camera.position.z = THREE.MathUtils.damp(
      camera.position.z,
      _defaultCamPos.z,
      lambda,
      delta,
    );

    controls.target.x = THREE.MathUtils.damp(
      controls.target.x,
      _defaultTarget.x,
      lambda,
      delta,
    );
    controls.target.y = THREE.MathUtils.damp(
      controls.target.y,
      _defaultTarget.y,
      lambda,
      delta,
    );
    controls.target.z = THREE.MathUtils.damp(
      controls.target.z,
      _defaultTarget.z,
      lambda,
      delta,
    );

    if (camera.position.distanceTo(_defaultCamPos) < 0.01) {
      camera.position.copy(_defaultCamPos);
      controls.target.copy(_defaultTarget);
      resettingCamera = false;
    }
  }

  function requestRender() {
    if (disposed) return;
    if (renderBusy) {
      renderDirty = true;
      return;
    }
    renderBusy = true;
    frameId = requestAnimationFrame((now) => {
      if (disposed) return;
      renderDirty = false;
      const delta = Math.min((now - lastTime) / 1000, 0.1);
      lastTime = now;

      stepResetCamera(delta);
      controls.update();
      renderer.render(scene, camera);

      const done = () => {
        renderBusy = false;
        if (disposed) return;
        if (renderDirty || autoRotateEnabled || resettingCamera) {
          requestRender();
        }
      };

      if (isSoftwareGl) {
        afterDraw(done);
      } else {
        done();
      }
    });
  }

  controls.addEventListener('start', () => {
    resettingCamera = false;
  });

  controls.addEventListener('change', () => {
    requestRender();
  });

  const maxAnisotropy = renderer.capabilities.getMaxAnisotropy();

  if (isConfiguredChannelUrl(glbUrl)) {
    const loader = new GLTFLoader();
    loader.load(
      glbUrl.trim(),
      (gltf) => {
        if (disposed) return;
        const model = gltf.scene;
        const box = new THREE.Box3().setFromObject(model);
        box.getSize(_boxSize);
        box.getCenter(_boxCenter);

        const maxDim = Math.max(_boxSize.x, _boxSize.y, _boxSize.z) || 1;
        const targetScale = 1.9 / maxDim;
        model.scale.setScalar(targetScale);
        model.position.sub(_boxCenter.multiplyScalar(targetScale));

        // Ground model flush onto contact shadow plane
        const scaledBox = new THREE.Box3().setFromObject(model);
        model.position.y += -0.76 - scaledBox.min.y;

        model.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.castShadow = !isSoftwareGl;
            mesh.receiveShadow = !isSoftwareGl;
          }
        });

        activeModelGroup = model;
        scene.add(model);
        if (!isSoftwareGl) renderer.compile(scene, camera);
        requestRender();
        onReady('glb');
      },
      undefined,
      () => {
        if (!disposed) {
          onError('ไม่สามารถโหลดไฟล์โมเดล GLB ได้');
        }
      },
    );
  } else {
    activeModelGroup = buildProceduralChuMillJar(maxAnisotropy);
    scene.add(activeModelGroup);
    if (!isSoftwareGl) renderer.compile(scene, camera);
    requestRender();
    onReady('procedural');
  }

  const resizeObserver = new ResizeObserver(() => {
    if (disposed) return;
    const nextW = Math.max(container.clientWidth, 300);
    const nextH = Math.max(container.clientHeight, 320);
    camera.aspect = nextW / nextH;
    camera.updateProjectionMatrix();
    renderer.setSize(nextW, nextH);
    requestRender();
  });
  resizeObserver.observe(container);

  return {
    setAutoRotate: (enabled: boolean) => {
      autoRotateEnabled = enabled && !prefersReducedMotion && !isSoftwareGl;
      controls.autoRotate = autoRotateEnabled;
      if (autoRotateEnabled) {
        lastTime = performance.now();
        requestRender();
      }
    },
    resetCamera: () => {
      resettingCamera = true;
      lastTime = performance.now();
      requestRender();
    },
    isSoftwareRenderer: () => isSoftwareGl,
    dispose: () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.dispose();

      if (activeModelGroup) {
        activeModelGroup.traverse((child) => {
          if ((child as THREE.Mesh).isMesh) {
            const mesh = child as THREE.Mesh;
            mesh.geometry.dispose();
            const mats = Array.isArray(mesh.material)
              ? mesh.material
              : [mesh.material];
            for (const mat of mats) {
              const std = mat as THREE.MeshStandardMaterial;
              std.map?.dispose();
              std.dispose();
            }
          }
        });
      }

      shadowGeo.dispose();
      shadowTex.dispose();
      shadowMat.dispose();
      envTexture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    },
  };
}
