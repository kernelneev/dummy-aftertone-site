// Aftertone v2.7.0 — 3D Sky scene: floating windows, daylight shader, lightbox
import * as THREE from 'three';
import { WINDOWS } from './windows-data.js';
import { Lightbox } from './lightbox.js';
import { VERSION } from './site-config.js';

const MEDIA_BASE = '/assets/media';

class SkyScene {
  constructor() {
    this.container = null;
    this.camera = null;
    this.renderer = null;
    this.scene = null;
    this.shaderMaterial = null;
    this.skyMesh = null;
    this.windows = [];
    this.windowMeshes = [];
    this.raycaster = new THREE.Raycaster();
    this.mouse = new THREE.Vector2(-1, -1);
    this.hoverIndex = null;
    this.lightbox = new Lightbox();
    this.lightbox.onClose = () => { this._resetHover(); };

    // Scroll / camera state
    this.scrollY = 0;
    this.targetScrollY = 0;
    this.trackHeight = 0;
    this.cameraTargetY = 0;
    this.lerp = 0.08;

    // Time / animation
    this.time = 0;
    this.frameId = null;
    this.paused = false;

    this._init();
  }

  _init() {
    this._buildDOM();
    this._createRenderer();
    this._createScene();
    // _createSky() removed — 358 WebP frames already contain the full sky + clouds.
    // Only lightweight floating window planes remain so GPU runs one renderer.
    this._createWindows();
    this._bindEvents();
    this._observeTrack();
    this._animate();
  }

  _buildDOM() {
    // Use existing #sky-canvas inside .sky-viewport (created in index.html)
    this.container = document.querySelector('.sky-viewport');
    if (!this.container) {
      this.container = document.createElement('div');
      this.container.className = 'sky-viewport';
      document.body.appendChild(this.container);
    }

    let canvas = document.getElementById('sky-canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'sky-canvas';
      this.container.appendChild(canvas);
    }

    // .sky-track is already in index.html; ensure it exists
    if (!document.getElementById('sky-track')) {
      const track = document.createElement('div');
      track.className = 'sky-track';
      track.id = 'sky-track';
      document.body.appendChild(track);
    }
  }

  _createRenderer() {
    const canvas = document.getElementById('sky-canvas');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    this.renderer.setPixelRatio(dpr);
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setClearColor(0x000000, 0); // transparent — WebP canvas is the sky
  }

  _createScene() {
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 2000);
    this.camera.position.set(0, 0, 600);
    this.camera.lookAt(0, 0, 0);
  }

  _createSky() {
    // Full-screen quad with a custom GLSL daylight sky + fBm clouds
    const vertexShader = `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `;

    const fragmentShader = `
      varying vec2 vUv;
      uniform float uTime;

      // Simple fBm noise
      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        float a = hash(i);
        float b = hash(i + vec2(1.0, 0.0));
        float c = hash(i + vec2(0.0, 1.0));
        float d = hash(i + vec2(1.0, 1.0));
        return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
      }

      float fBm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
        for (int i = 0; i < 5; i++) {
          v += a * noise(p);
          p = rot * p * 2.0;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = vUv;
        // Daylight gradient: #7baad8 -> #b9d5ee -> #eef2f6 (top to bottom)
        vec3 top = vec3(0.482, 0.667, 0.847);
        vec3 mid = vec3(0.725, 0.835, 0.933);
        vec3 bottom = vec3(0.937, 0.949, 0.969);
        vec3 color = mix(mix(top, mid, uv.y * 1.4), mid, smoothstep(0.5, 0.9, uv.y));
        color = mix(color, bottom, smoothstep(0.75, 1.0, uv.y));

        // Slow drifting fBm clouds
        vec2 q = uv * 1.6;
        q.x += uTime * 0.05;
        float clouds = fBm(q * 3.0);
        clouds = pow(clouds, 3.0);
        vec3 cloudColor = vec3(1.0, 1.0, 1.0);
        color = mix(color, cloudColor, clouds * 0.5);

        gl_FragColor = vec4(color, 1.0);
      }
    `;

    this.shaderMaterial = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: { uTime: { value: 0 } },
    });

    const geo = new THREE.PlaneGeometry(2000, 2000);
    this.skyMesh = new THREE.Mesh(geo, this.shaderMaterial);
    this.skyMesh.position.z = -400;
    this.scene.add(this.skyMesh);
  }

  _createWindows() {
    const group = new THREE.Group();
    const count = WINDOWS.length;

    WINDOWS.forEach((w, i) => {
      // Curved distribution along the 550vh scroll distance
      const t = i / Math.max(count - 1, 1);
      // Windows alternate left / right across the sky
      const side = (i % 2 === 0) ? -1 : 1;
      const x = side * (260 + Math.sin(t * Math.PI) * 70);
      // y matches camera scroll position: windows start below the initial viewport (y = -360)
      // so that at scrollY = 0 the hero headline and buttons are completely clean
      const y = -360 - t * 2000;
      const z = 70 + Math.sin(t * Math.PI) * 50;

      const mesh = this._makeWindowMesh(w, x, y, z);
      mesh.userData = { index: i, w, yBase: y };
      mesh.visible = false;
      if (mesh.material) mesh.material.opacity = 0;
      group.add(mesh);
      this.windowMeshes.push(mesh);
    });

    this.scene.add(group);
  }

  _makeWindowMesh(w, x, y, z) {
    const width = 260;
    const height = 160;
    const geo = new THREE.PlaneGeometry(width, height);
    const texture = this._loadWindowTexture(w);
    const mat = new THREE.MeshBasicMaterial({ map: texture, transparent: true });
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    mesh.lookAt(0, y, 600);
    // Slight banking angle for tactile floating feel
    mesh.rotation.z = (w.id % 2 === 0 ? 1 : -1) * 0.035;
    return mesh;
  }

  _loadWindowTexture(w) {
    // Prefer real media; fall back to a crisp HTML5 Canvas Liquid Glass card
    const media = w.media;
    const hasMedia = media && media.trim().length > 0;
    if (hasMedia) {
      const loader = new THREE.TextureLoader();
      let texture = null;
      try {
        texture = loader.load(
          media,
          undefined,
          undefined,
          (err) => {
            console.warn(`Aftertone: media failed for ${w.title}`, media, err);
            texture = this._canvasTexture(w);
          }
        );
      } catch (e) {
        texture = this._canvasTexture(w);
      }
      return texture || this._canvasTexture(w);
    }
    return this._canvasTexture(w);
  }

  _canvasTexture(w) {
    // Exact 1.625 aspect ratio matching PlaneGeometry(260, 160)
    const cw = 780;
    const ch = 480;
    const canvas = document.createElement('canvas');
    canvas.width = cw;
    canvas.height = ch;
    const ctx = canvas.getContext('2d');

    // Rounded rectangle card path
    const r = 28;
    ctx.beginPath();
    ctx.moveTo(r, 0);
    ctx.lineTo(cw - r, 0);
    ctx.quadraticCurveTo(cw, 0, cw, r);
    ctx.lineTo(cw, ch - r);
    ctx.quadraticCurveTo(cw, ch, cw - r, ch);
    ctx.lineTo(r, ch);
    ctx.quadraticCurveTo(0, ch, 0, ch - r);
    ctx.lineTo(0, r);
    ctx.quadraticCurveTo(0, 0, r, 0);
    ctx.closePath();
    ctx.clip();

    // Dark Aurora Obsidian background #0c0c12 -> #07070a
    const grad = ctx.createLinearGradient(0, 0, cw, ch);
    grad.addColorStop(0, '#12121b');
    grad.addColorStop(0.6, '#09090e');
    grad.addColorStop(1, '#050508');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, ch);

    // Subtle ambient color glow from accent
    const radial = ctx.createRadialGradient(cw * 0.8, ch * 0.2, 10, cw * 0.8, ch * 0.2, cw * 0.6);
    radial.addColorStop(0, (w.accent || '#9A6BFF') + '33');
    radial.addColorStop(1, 'transparent');
    ctx.fillStyle = radial;
    ctx.fillRect(0, 0, cw, ch);

    // Header bar
    ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
    ctx.fillRect(0, 0, cw, 64);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
    ctx.fillRect(0, 64, cw, 1.5);

    // Glowing accent pill / dot
    ctx.fillStyle = w.accent || '#9A6BFF';
    ctx.shadowColor = w.accent || '#9A6BFF';
    ctx.shadowBlur = 14;
    ctx.beginPath();
    ctx.arc(36, 32, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowBlur = 0;

    // Index badge (e.g. "01 / 12")
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.font = '600 20px "SF Mono", ui-monospace, monospace';
    ctx.fillText(w.index, 62, 39);

    // Release version in the canvas header.
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.font = '500 17px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.fillText('Aftertone ' + VERSION, cw - 36, 38);
    ctx.textAlign = 'left';

    // Title
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '700 38px system-ui, sans-serif';
    ctx.fillText(w.title, 40, 140);

    // Tagline
    ctx.fillStyle = '#A1A1A6';
    ctx.font = '500 22px system-ui, sans-serif';
    ctx.fillText(w.tagline, 40, 185);

    // Bullets
    let yy = 245;
    ctx.font = '500 19px system-ui, sans-serif';
    w.bullets.forEach((b) => {
      // Bullet dot
      ctx.fillStyle = w.accent || '#9A6BFF';
      ctx.beginPath();
      ctx.arc(46, yy - 6, 4.5, 0, Math.PI * 2);
      ctx.fill();

      // Bullet text
      ctx.fillStyle = '#E5E5EA';
      ctx.fillText(b, 66, yy);
      yy += 38;
    });

    // Decorative mini vinyl / player glyph in bottom right
    const px = cw - 120;
    const py = ch - 110;
    ctx.save();
    ctx.beginPath();
    ctx.arc(px, py, 42, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(px, py, 16, 0, Math.PI * 2);
    ctx.fillStyle = w.accent || '#9A6BFF';
    ctx.fill();
    ctx.restore();

    // Specular top highlight & outer hairline border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(r, 1.5);
    ctx.lineTo(cw - r, 1.5);
    ctx.stroke();

    const texture = new THREE.CanvasTexture(canvas);
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.needsUpdate = true;
    return texture;
  }

  _bindEvents() {
    window.addEventListener('resize', this._onResize.bind(this), { passive: true });
    window.addEventListener('scroll', this._onScroll.bind(this), { passive: true });
    window.addEventListener('pointermove', this._onPointerMove.bind(this), { passive: true });

    // Click on floating 3D window in sky opens lightbox
    const canvas = document.getElementById('sky-canvas');
    if (canvas) {
      canvas.addEventListener('click', () => {
        this.raycaster.setFromCamera(this.mouse, this.camera);
        const intersects = this.raycaster.intersectObjects(this.windowMeshes);
        if (intersects.length > 0) {
          const index = intersects[0].object.userData.index;
          if (typeof index === 'number') {
            this.lightbox.open(index, WINDOWS);
          }
        }
      });
    }

    // Jump pill clicks (delegated)
    document.addEventListener('click', (e) => {
      const pill = e.target.closest('[data-jump]');
      if (!pill) return;
      e.preventDefault();
      const index = Number(pill.dataset.jump);
      if (!Number.isNaN(index)) this._jumpToWindow(index);
    });
  }

  _onResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  }

  _onScroll() {
    this.targetScrollY = window.scrollY;
    this.trackHeight = document.getElementById('sky-track')?.clientHeight || window.innerHeight * 7;
    // End-of-sky transition card visibility
    const endCard = document.querySelector('.end-card');
    if (endCard) {
      const nearEnd = this.targetScrollY > this.trackHeight - window.innerHeight * 1.5;
      endCard.classList.toggle('visible', nearEnd);
    }
  }

  _onPointerMove(e) {
    this.mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    this.mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
  }

  _observeTrack() {
    const track = document.getElementById('sky-track');
    if (!track) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          this.paused = !entry.isIntersecting;
        }
      },
      { threshold: 0 }
    );
    io.observe(track);
  }

  _jumpToWindow(index) {
    if (index < 0 || index >= this.windowMeshes.length) return;
    const track = document.getElementById('sky-track');
    if (track) {
      const max = track.offsetHeight - window.innerHeight;
      const targetScroll = (index / (this.windowMeshes.length - 1)) * max * 0.94 + 0.03 * max;
      window.scrollTo({ top: targetScroll, behavior: 'smooth' });
    }
  }

  _resetHover() {
    if (this.hoverIndex !== null) {
      const mesh = this.windowMeshes[this.hoverIndex];
      mesh.scale.set(1, 1, 1);
      document.body.style.cursor = 'default';
      this.hoverIndex = null;
    }
  }

  _animate() {
    this.frameId = requestAnimationFrame(() => this._animate());
    if (this.paused) return;

    this.time += 0.016;
    if (this.shaderMaterial) {
      this.shaderMaterial.uniforms.uTime.value = this.time;
    }

    // Damped scroll interpolation
    this.scrollY += (this.targetScrollY - this.scrollY) * this.lerp;

    // Camera drifts down with scroll along the vertical window spline
    const progress = this.scrollY / Math.max(this.trackHeight - window.innerHeight, 1);
    const clamped = Math.max(0, Math.min(1, progress));
    const targetY = -clamped * 2360;
    this.camera.position.y = THREE.MathUtils.lerp(this.camera.position.y, targetY + this.cameraTargetY * 0.1, this.lerp);
    this.cameraTargetY = THREE.MathUtils.lerp(this.cameraTargetY, 0, this.lerp);

    // Floating windows only fade in when user scrubs down into the sky showcase (clamped > 0.03)
    const showWindows = clamped > 0.03 && clamped < 0.98;
    const windowOpacity = showWindows ? THREE.MathUtils.clamp((clamped - 0.03) * 15, 0, 1) : 0;

    // Bobbing + mouse parallax tilt for windows
    this.windowMeshes.forEach((mesh, i) => {
      mesh.visible = showWindows;
      if (mesh.material) mesh.material.opacity = windowOpacity;
      if (!showWindows) return;

      const w = mesh.userData.w;
      const bob = Math.sin(this.time * 1.2 + i) * 6;
      mesh.position.y = mesh.userData.yBase !== undefined ? mesh.userData.yBase + bob : mesh.position.y + 0;
      // Store base if not set
      if (mesh.userData.yBase === undefined) mesh.userData.yBase = mesh.position.y - bob;

      // Mouse parallax tilt
      const tiltX = (this.mouse.x - 0) * 0.02;
      const tiltY = (this.mouse.y - 0) * 0.02;
      mesh.rotation.x = tiltY * 0.15;
      mesh.rotation.y = tiltX * 0.15;

      // Hover scale
      const hovered = this.hoverIndex === i;
      const targetScale = hovered ? 1.06 : 1.0;
      mesh.scale.x = THREE.MathUtils.lerp(mesh.scale.x, targetScale, 0.1);
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, targetScale, 0.1);
    });

    // Raycaster hover / click
    this.raycaster.setFromCamera(this.mouse, this.camera);
    const intersects = this.raycaster.intersectObjects(this.windowMeshes);
    if (intersects.length > 0) {
      const mesh = intersects[0].object;
      const index = mesh.userData.index;
      if (this.hoverIndex !== index) {
        if (this.hoverIndex !== null) {
          const prev = this.windowMeshes[this.hoverIndex];
          prev.scale.set(1, 1, 1);
        }
        this.hoverIndex = index;
        document.body.style.cursor = 'pointer';
      }
      mesh.scale.x = THREE.MathUtils.lerp(mesh.scale.x, 1.06, 0.15);
      mesh.scale.y = THREE.MathUtils.lerp(mesh.scale.y, 1.06, 0.15);
    } else if (this.hoverIndex !== null) {
      // handled by per-mesh lerp above back to 1.0 when loop runs, but snap cursor
      document.body.style.cursor = 'default';
    }

    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    if (this.frameId) cancelAnimationFrame(this.frameId);
    this.renderer.dispose();
    this.lightbox.backdrop?.remove();
    this.container?.remove();
    document.getElementById('sky-track')?.remove();
  }
}

export { SkyScene };
