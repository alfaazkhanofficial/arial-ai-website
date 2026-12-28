import { useEffect, useRef } from 'react';

const EARTH_DAY = '/assets/earth-day-Chraai7K.webp';
const EARTH_NIGHT = '/assets/earth-night-B2s8sN8x.webp';
const DEG = Math.PI / 180;
const ROT_SPEED = 0.06;
const TARGET_FPS = 30;
const ROW_STEP = 3.6;
const INITIAL_LON = 66;
const TILT = 0.36;
const TINT: [number, number, number] = [0, 229 / 255, 1];
const DAY_MS = 864e5;
const UNIX_J2000 = 2440588;
const J2000 = 2451545;
const OBLIQUITY = DEG * 23.4397;

const toJulian = (ms: number) => ms / DAY_MS - 0.5 + UNIX_J2000 - J2000;
const solarMeanAnomaly = (d: number) => DEG * (357.5291 + 0.98560028 * d);
const eclipticLongitude = (m: number) => {
  const c = DEG * (1.9148 * Math.sin(m) + 0.02 * Math.sin(2 * m) + 0.0003 * Math.sin(3 * m));
  return m + c + DEG * 102.9372 + Math.PI;
};
const sunDec = (l: number) => Math.asin(Math.sin(OBLIQUITY) * Math.sin(l));
const sunRA = (l: number) => Math.atan2(Math.sin(l) * Math.cos(OBLIQUITY), Math.cos(l));
const wrapLon = (deg: number) => (((deg + 180) % 360) + 360) % 360 - 180;

const getSubsolar = (ms: number) => {
  const d = toJulian(ms);
  const l = eclipticLongitude(solarMeanAnomaly(d));
  const gmst = DEG * (280.16 + 360.9856235 * d);
  return { lat: sunDec(l) / DEG, lon: wrapLon((sunRA(l) - gmst) / DEG) };
};

const latLonToVec = (lat: number, lon: number): [number, number, number] => [
  Math.cos(lat * DEG) * Math.sin(lon * DEG),
  Math.sin(lat * DEG),
  Math.cos(lat * DEG) * Math.cos(lon * DEG),
];

const rotateVec = (v: [number, number, number], yaw: number, pitch: number): [number, number, number] => {
  const cy = Math.cos(-yaw);
  const sy = Math.sin(-yaw);
  const x = v[0] * cy + v[2] * sy;
  const z0 = -v[0] * sy + v[2] * cy;
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  return [x, v[1] * cp - z0 * sp, v[1] * sp + z0 * cp];
};

const setRotMat = (yaw: number, pitch: number, out: Float32Array) => {
  const cy = Math.cos(yaw);
  const sy = -Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);
  out.set([cy, 0, sy, sy * sp, cp, -cy * sp, -sy * cp, sp, cy * cp]);
  return out;
};

const VERT_SRC = `#version 300 es
void main() {
    vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
    gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`;

const FRAG_SRC = `#version 300 es
precision highp float;
uniform sampler2D uDay;
uniform sampler2D uNight;
uniform vec2 uCenter;
uniform float uRadius;
uniform mat3 uRot;
uniform vec3 uSun;
uniform vec3 uTint;
uniform float uReady;
uniform float uRows;
uniform float uLod;
uniform float uScan;
uniform float uSweep;
out vec4 outColor;
const float PI = 3.141592653589793;

void main() {
    vec2 p = (gl_FragCoord.xy - uCenter) / uRadius;
    float r = length(p);
    float px = 1.0 / uRadius;
    float z = sqrt(max(1.0 - r * r, 0.0));
    vec3 nV = vec3(p, z);
    vec3 nE = uRot * nV;
    float lat = asin(clamp(nE.y, -1.0, 1.0));
    float lon = atan(nE.x, nE.z);

    float dLat = PI / uRows;
    float row = clamp(floor((lat + PI * 0.5) / dLat), 0.0, uRows - 1.0);
    float latC = -PI * 0.5 + (row + 0.5) * dLat;
    float cols = max(1.0, floor(2.0 * PI * cos(latC) / dLat + 0.5));
    float dLon = 2.0 * PI / cols;
    float shift = mod(row, 2.0) * 0.5;
    float cell = floor((lon + PI) / dLon - shift);
    float lonC = -PI + (cell + 0.5 + shift) * dLon;
    float cl = cos(latC);
    vec3 c = vec3(cl * sin(lonC), sin(latC), cl * cos(lonC));
    float d = length(nE - c);

    vec2 uvC = vec2(lonC / (2.0 * PI) + 0.5, 0.5 - latC / PI);
    vec3 day = textureLod(uDay, uvC, uLod).rgb;
    float sea = smoothstep(0.02, 0.09, day.b - max(day.r, day.g * 0.94));
    float land = step(sea, 0.5) * uReady;
    float glow = dot(textureLod(uNight, uvC, max(uLod - 1.0, 0.0)).rgb, vec3(0.3, 0.59, 0.11));
    float city = smoothstep(0.07, 0.42, glow) * land;

    float mu = dot(nV, uSun);
    float lit = smoothstep(-0.14, 0.24, mu);

    float fres = pow(1.0 - z, 4.0);
    vec3 col = vec3(0.008, 0.017, 0.024) + uTint * (0.016 + 0.045 * lit * z);

    float aa = px / max(z, 0.3);
    float rad = dLat * 0.27;
    vec3 ink = mix(uTint, vec3(1.0), 0.28) * mix(0.34, 1.0, lit);
    float night = city * (1.0 - 0.72 * lit);
    vec3 dotCol = mix(ink, vec3(1.0, 0.80, 0.50) * 1.12, night);
    float size = rad * (1.0 + 0.30 * night);
    float dotA = (1.0 - smoothstep(size - aa, size + aa, d)) * land;

    float seaA = (1.0 - smoothstep(rad * 0.42 - aa, rad * 0.42 + aa, d)) * (1.0 - land) * 0.085;

    float bar = exp(-pow((p.x - uSweep) * 4.2, 2.0)) * uScan;
    float limb = smoothstep(0.03, 0.34, z);
    col += dotCol * dotA * limb * (1.0 + 1.6 * bar);
    col += uTint * seaA * limb * (1.0 + 1.2 * bar);
    col += uTint * bar * 0.05 * z;

    vec2 s2 = uSun.xy;
    float side = length(s2) > 0.001 ? dot(p / max(r, 0.0001), normalize(s2)) * length(s2) : 0.0;
    float sunSide = smoothstep(-0.7, 0.9, side + uSun.z * 0.3);
    col += uTint * fres * (0.07 + 0.42 * sunSide);

    float edge = smoothstep(1.0, 1.0 - 1.5 * px, r);
    float out1 = max(r - 1.0, 0.0);
    float halo = exp(-out1 * 24.0) * (0.07 + 0.25 * sunSide);
    halo *= smoothstep(1.0 - 2.0 * px, 1.0 + px, r);

    vec3 rgb = col * edge + uTint * halo * (1.0 - edge);
    outColor = vec4(rgb, edge + halo * (1.0 - edge));
}`;

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image();
    img.decoding = 'async';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`image failed: ${src}`));
    img.src = src;
  });

function createGlobeRenderer(canvas: HTMLCanvasElement) {
  const gl = canvas.getContext('webgl2', {
    alpha: true,
    antialias: false,
    premultipliedAlpha: true,
    powerPreference: 'low-power',
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, src);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  };

  const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
  const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
  if (!vs || !fs) return null;

  const prog = gl.createProgram();
  if (!prog) return null;
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;

  const vao = gl.createVertexArray();
  const loc = (name: string) => gl.getUniformLocation(prog, name);
  const uniforms = {
    day: loc('uDay'),
    night: loc('uNight'),
    center: loc('uCenter'),
    radius: loc('uRadius'),
    rot: loc('uRot'),
    sun: loc('uSun'),
    tint: loc('uTint'),
    ready: loc('uReady'),
    rows: loc('uRows'),
    lod: loc('uLod'),
    scan: loc('uScan'),
    sweep: loc('uSweep'),
  };

  let imgHeight = 512;
  const textures = [gl.createTexture(), gl.createTexture()];
  const uploadTex = (tex: WebGLTexture | null, img: HTMLImageElement) => {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.REPEAT);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  };

  return {
    setImages(day: HTMLImageElement, night: HTMLImageElement) {
      imgHeight = day.naturalHeight || 512;
      uploadTex(textures[0], day);
      uploadTex(textures[1], night);
    },
    render(opts: {
      w: number;
      h: number;
      cx: number;
      cy: number;
      r: number;
      rot: Float32Array;
      sun: [number, number, number];
      ready: number;
      rows: number;
      scan: number;
      sweep: number;
    }) {
      if (canvas.width !== opts.w || canvas.height !== opts.h) {
        canvas.width = opts.w;
        canvas.height = opts.h;
      }
      gl.viewport(0, 0, opts.w, opts.h);
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.useProgram(prog);
      gl.bindVertexArray(vao);

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, textures[0]);
      gl.uniform1i(uniforms.day, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, textures[1]);
      gl.uniform1i(uniforms.night, 1);

      gl.uniform2f(uniforms.center, opts.cx, opts.h - opts.cy);
      gl.uniform1f(uniforms.radius, opts.r);
      gl.uniformMatrix3fv(uniforms.rot, false, opts.rot);
      gl.uniform3f(uniforms.sun, opts.sun[0], opts.sun[1], opts.sun[2]);
      gl.uniform3f(uniforms.tint, TINT[0], TINT[1], TINT[2]);
      gl.uniform1f(uniforms.ready, opts.ready);
      gl.uniform1f(uniforms.rows, opts.rows);
      gl.uniform1f(uniforms.lod, Math.max(0, Math.log2(imgHeight / opts.rows) - 1));
      gl.uniform1f(uniforms.scan, opts.scan);
      gl.uniform1f(uniforms.sweep, opts.sweep);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    dispose() {
      textures.forEach((t) => gl.deleteTexture(t));
      gl.deleteProgram(prog);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.deleteVertexArray(vao);
    },
  };
}

export function WorldGlobe({
  workingRef,
  className = '',
}: {
  workingRef: React.MutableRefObject<boolean>;
  className?: string;
}) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fallbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    if (!wrap || !canvas) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: ReturnType<typeof createGlobeRenderer> = null;
    let initialized = false;
    let alive = true;
    let visible = false;
    let rafId = 0;
    let timeoutId = 0;
    let readyAt = 0;
    let lastTs = 0;
    let elapsed = 0;
    let scan = 0;
    let yaw = (INITIAL_LON - 18) * DEG;
    let sunVec: [number, number, number] = [0, 0, 1];
    let lastSunCheck = 0;
    const rotMat = new Float32Array(9);

    const init = () => {
      if (initialized) return;
      initialized = true;
      renderer = createGlobeRenderer(canvas);
      if (!renderer) {
        fallbackRef.current?.removeAttribute('hidden');
        return;
      }
      Promise.all([loadImage(EARTH_DAY), loadImage(EARTH_NIGHT)])
        .then(([day, night]) => {
          if (!alive || !renderer) return;
          renderer.setImages(day, night);
          readyAt = performance.now();
        })
        .catch(() => {});
    };

    const draw = (ts: number) => {
      if (!renderer) return;
      const w = wrap.clientWidth;
      const h = wrap.clientHeight;
      if (w < 60 || h < 60) return;

      const dt = lastTs ? Math.min(0.12, (ts - lastTs) / 1000) : 0;
      lastTs = ts;
      elapsed += dt;

      const isWorking = !!workingRef?.current;
      scan += ((isWorking ? 1 : 0) - scan) * Math.min(1, dt * 2.5);
      if (!reduced) {
        yaw -= dt * ROT_SPEED * (1 + 1.6 * scan);
      }

      const now = Date.now();
      if (now - lastSunCheck > 10000) {
        const sub = getSubsolar(now);
        sunVec = latLonToVec(sub.lat, sub.lon);
        lastSunCheck = now;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const r = Math.max(30, Math.min(h / 2 - 18, w / 2 - 18));
      const rows = Math.max(36, Math.min(150, Math.round((Math.PI * r) / ROW_STEP)));

      renderer.render({
        w: Math.round(w * dpr),
        h: Math.round(h * dpr),
        cx: (w / 2) * dpr,
        cy: (h / 2) * dpr,
        r: r * dpr,
        rot: setRotMat(yaw, TILT, rotMat),
        sun: rotateVec(sunVec, yaw, TILT),
        ready: readyAt ? Math.min(1, (performance.now() - readyAt) / 900) : 0,
        rows,
        scan,
        sweep: reduced ? 0 : -1.3 + 2.6 * ((elapsed * 0.36) % 1),
      });
    };

    const tick = () => {
      if (!alive || !visible) return;
      rafId = requestAnimationFrame((ts) => {
        draw(ts);
        timeoutId = window.setTimeout(tick, reduced ? 1000 : 1000 / TARGET_FPS);
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const wasVisible = visible;
        visible = entry.isIntersecting;
        if (visible) init();
        if (visible && !wasVisible) {
          lastTs = 0;
          tick();
        }
      },
      { rootMargin: '200px 0px' }
    );
    observer.observe(wrap);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      renderer = null;
      fallbackRef.current?.removeAttribute('hidden');
    };
    canvas.addEventListener('webglcontextlost', onContextLost);

    return () => {
      alive = false;
      observer.disconnect();
      cancelAnimationFrame(rafId);
      clearTimeout(timeoutId);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      renderer?.dispose();
    };
  }, [workingRef]);

  return (
    <div ref={wrapRef} className={`relative ${className}`} aria-hidden="true">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
      <div
        ref={fallbackRef}
        hidden
        className="absolute left-1/2 top-1/2 aspect-square w-[78%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/25 bg-[radial-gradient(circle_at_35%_30%,rgba(0,229,255,0.16),rgba(4,10,14,0.96)_70%)]"
      />
    </div>
  );
}
