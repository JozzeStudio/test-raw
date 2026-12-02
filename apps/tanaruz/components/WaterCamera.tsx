"use client";

import { useEffect, useRef, type RefObject } from "react";

/*
  A camera sitting in the water, half above and half below the surface (an "over-under" shot).
  Drawn live in WebGL from one picture:
  - above the waterline the picture as it is, with a thin wet film near the surface;
  - the waterline itself moves, and has the thick lip water makes on a lens;
  - below, the same picture refracted, blurred and tinted by the water, with light rays, caustics
    and out-of-focus specks of light (the bokeh in the inspiration shot);
  - a surge can roll across the lens (surge, surgeX), leaving droplets behind (wet).
  The parent drives the camera by writing to `state` (no re-renders). The picture's own waterline
  (focusY, in picture height 0..1) is pinned to the camera's waterline (level, screen height 0..1).
*/
export type WaterState = {
  level: number; // waterline, 0 = top of the frame, 1 = bottom
  zoom: number; // 1 = the picture covers the frame
  focusX: number; // picture x (0..1) kept at the centre of the frame
  focusY: number; // picture y (0..1) pinned to the waterline
  roll: number; // camera roll, radians
  surge: number; // 0..1, height of a wave rushing across the lens
  surgeX: number; // where its front is, frame width 0..1 (moves right to left)
  wet: number; // 0..1, droplets left on the lens above water
  surgeHeight?: number; // how far up the frame a surge climbs (default 0.42)
  eye?: number; // 0..1, water in your eyes: the picture runs and blurs, bright lights crack into stars
  glow?: number; // brightness of the lights in the picture (1 = as photographed)
  open?: number; // 0..1, daylight and dark water fading into the picture (1 = only the picture, the default)
  tearAngle?: number; // pitch of the line between daylight and water, radians, right side higher (default 0)
  tearY?: number; // where that line crosses the middle of the frame, 0 = top (default 0.5)
  lightsFrom?: number; // picture y (0..1) below which the lights are (keeps a bright sky from cracking)
};

export const calmWater = (level = 0.6): WaterState => ({
  level,
  zoom: 1,
  focusX: 0.5,
  focusY: 0.657, // where the RIVIER sits in the water in rivier-render.jpg
  roll: 0,
  surge: 0,
  surgeX: 1.5,
  wet: 0,
});

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform sampler2D uTex;
uniform vec2 uRes;
uniform float uTime, uLevel, uZoom, uRoll, uSurge, uSurgeX, uSurgeH, uWet, uImgAspect, uEye, uGlow, uLightsFrom, uOpen, uTearAngle, uTearY;
uniform vec2 uFocus;

// How strong the sparkle is: the star rays and how much each light swells (was 2.0).
const float SPARKLE = 1.1;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.03; a *= 0.5; }
  return v;
}

// frame pixel (y down) -> picture uv
vec2 toImg(vec2 px) {
  float wi = max(uRes.x, uRes.y * uImgAspect) * uZoom;
  vec2 size = vec2(wi, wi / uImgAspect);
  vec2 anchor = vec2(0.5 * uRes.x, uLevel * uRes.y);
  return (px - anchor) / size + uFocus;
}
vec3 img(vec2 uv) { return texture2D(uTex, clamp(uv, vec2(0.002), vec2(0.998))).rgb; }

// the waterline's height at x (both as frame fractions)
// How much a point of the picture is a light: brighter than its surroundings, below lightsFrom.
float light(vec2 uv) {
  float l = dot(img(uv), vec3(0.299, 0.587, 0.114));
  vec2 o = vec2(0.035, 0.035 * uImgAspect);
  float around = dot(img(uv + vec2(o.x, 0.0)) + img(uv - vec2(o.x, 0.0)) + img(uv + vec2(0.0, o.y)) + img(uv - vec2(0.0, o.y)), vec3(0.0748, 0.1468, 0.0285));
  return max(l - around - 0.1, 0.0) * smoothstep(uLightsFrom - 0.04, uLightsFrom + 0.04, uv.y);
}

// A rounded swell: 0 → a single soft peak at the middle → 0.
float bell(float x) { float v = sin(3.14159 * clamp(x, 0.0, 1.0)); return v * v; }

// Each light has its own moment while the eyes are wet: it swells to a rounded peak and fades,
// at its own time (taken from where it sits in the picture), and some catch a second, smaller one.
float twinkle(vec2 uv) {
  float ph = noise(uv * vec2(2.6, 2.0) + 3.7); // low frequency: one timing across a whole light
  float first = bell((uTime + 0.3 - ph * 1.1) / 0.9); // some lights are already rising at 0 s
  float second = 0.6 * bell((uTime - 0.7 - ph * 0.8) / 0.8);
  return max(first, second);
}

float waterline(float x) {
  float a = uRes.x / uRes.y;
  float xs = x * a;
  float y = uLevel
    + 0.006 * sin(xs * 6.0 + uTime * 1.1)
    + 0.004 * sin(xs * 15.0 - uTime * 1.7)
    + 0.0018 * sin(xs * 39.0 + uTime * 3.1)
    + 0.008 * (fbm(vec2(xs * 2.5, uTime * 0.35)) - 0.5);
  float d = (x - uSurgeX) * a;
  y -= uSurge * uSurgeH * smoothstep(-0.3, 0.08, d) * exp(-max(d, 0.0) * 1.1);
  y += uSurge * 0.07 * (fbm(vec2(xs * 7.0 + uTime * 2.5, uTime * 1.5)) - 0.5); // a broken, frothing edge
  return y;
}

float bokeh(vec2 q, float scale, float seed, vec2 drift) {
  vec2 g = q * scale + drift;
  vec2 id = floor(g);
  vec2 f = fract(g) - 0.5;
  float on = step(0.6, hash(id + seed));
  vec2 o = (vec2(hash(id + seed + 1.3), hash(id + seed + 2.7)) - 0.5) * 0.45;
  float rad = 0.16 + 0.24 * hash(id + seed + 3.1);
  float dd = length(f - o);
  float disc = smoothstep(rad, rad - 0.07, dd);
  float rim = smoothstep(rad - 0.12, rad - 0.03, dd) * disc;
  return on * disc * (0.75 + 0.25 * rim) * (0.3 + 0.7 * hash(id + seed + 4.9));
}

void main() {
  vec2 px = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  vec2 c = uRes * 0.5;
  float cr = cos(uRoll), sr = sin(uRoll);
  px = mat2(cr, -sr, sr, cr) * (px - c) + c;
  vec2 s = px / uRes;
  float t = uTime;

  // The opening: daylight on one side of a pitched line (the water's own slope, right side higher)
  // and dark water on the other, fading into the picture. The fade starts at the line and spreads
  // outwards, softly and a little unevenly, with no hard edge.
  float reveal = 1.0; // 0 = still daylight / dark water, 1 = the picture
  float side = 1.0; // < 0 on the daylight side of the line, > 0 on the water side
  if (uOpen < 0.999) {
    float a = uRes.x / uRes.y;
    vec2 q0 = vec2((s.x - 0.5) * a, s.y - uTearY);
    vec2 n = vec2(sin(uTearAngle), cos(uTearAngle)); // across the line, towards the water
    side = dot(q0, n);
    float uneven = 0.18 * (fbm(vec2(dot(q0, vec2(n.y, -n.x)) * 2.5, side * 2.0 + t * 0.2)) - 0.5);
    reveal = smoothstep(0.0, 1.0, uOpen * 1.7 - abs(side) * 0.7 + uneven);
  }
  float L = waterline(s.x);
  float d = s.y - L; // > 0 under water
  float lip = 0.016 + 0.02 * uSurge;
  vec2 q = vec2(s.x * uRes.x / uRes.y, s.y);
  vec3 col;

  if (d < 0.0) {
    // Above: the picture, with a thin film of water running near the surface.
    float film = smoothstep(-0.06, 0.0, d);
    vec2 wobble = vec2(0.0, film * film * 0.012 * sin(s.x * 38.0 + t * 2.3));
    col = img(toImg(px + wobble * uRes.y));
    col = mix(col, col * 1.06 + 0.03, film);
    if (uEye > 0.001) {
      // Water in your eyes: the picture runs and swims out of focus...
      vec2 run = vec2(fbm(s * 3.0 + vec2(0.0, t * 0.7)), fbm(s * 3.4 + vec2(t * 0.45, 4.0))) - 0.5;
      vec2 at = px + wobble * uRes.y + run * uEye * 0.022 * uRes.y; // a gentle swim, not a wobble
      vec3 acc = vec3(0.0);
      for (int i = 0; i < 10; i++) {
        float a = float(i) * 2.39996;
        acc += img(toImg(at + vec2(cos(a), sin(a) * 1.4) * uEye * 0.016 * uRes.y * sqrt((float(i) + 0.5) / 10.0)));
      }
      col = mix(col, acc / 10.0, smoothstep(0.0, 0.4, uEye));
      // ...and every bright light cracks into a star.
      float star = 0.0;
      for (int k = 0; k < 4; k++) {
        float a = 0.42 + float(k) * 0.785 + run.x * 0.15; // steady rays
        vec2 dir = vec2(cos(a), sin(a)) * uRes.y * 0.011 * (0.6 + 0.6 * uEye);
        for (int j = 1; j <= 7; j++) {
          float f = float(j) + hash(px + float(k) * 17.0) - 0.5; // dithered, so the rays are smooth
          vec2 u1 = toImg(at + dir * f);
          vec2 u2 = toImg(at - dir * f);
          star += (light(u1) * twinkle(u1) + light(u2) * twinkle(u2)) * exp(-f * 0.32);
        }
      }
      col += star * smoothstep(0.0, 0.35, uEye) * SPARKLE * vec3(1.0, 0.97, 0.9);
    }
    // The lights in the picture, dimmed or brightened.
    // While the eyes are wet each light swells to its moment and fades back to how it was.
    vec2 here = toImg(px);
    float moment = mix(1.0, 1.0 + 0.55 * SPARKLE * twinkle(here), smoothstep(0.0, 0.3, uEye)); // never dimmed: only brighter
    col += col * smoothstep(0.0, 0.12, light(here)) * (moment * uGlow - 1.0) * 0.8;
    // Droplets on the lens, after a wave: each one a small lens of its own.
    float b = bokeh(q, 6.0, 31.0, vec2(0.0, t * 0.012)) + bokeh(q, 11.0, 57.0, vec2(0.0, t * 0.02)) * 0.7;
    vec3 through = img(toImg(px + vec2(0.0, -0.03 * uRes.y)));
    col = mix(col, through * 1.12 + 0.05, clamp(b, 0.0, 1.0) * uWet * 0.75);
  } else if (d < lip) {
    // The lip: water curving against the lens. A squeezed mirror of what's above, a bright edge,
    // then dark where the light bends away.
    float k = d / lip;
    vec2 mp = vec2(px.x, (L - d * 3.0) * uRes.y);
    vec3 refl = img(toImg(mp)) * 0.92;
    vec3 band = vec3(0.05, 0.17, 0.2);
    col = mix(refl, band, smoothstep(0.05, 0.75, k));
    col = mix(col, vec3(0.08, 0.27, 0.31), smoothstep(0.7, 1.0, k));
    col += vec3(1.0, 0.98, 0.94) * 0.16 * exp(-k * 9.0);
    col += vec3(0.9, 0.95, 0.95) * uSurge * 0.35 * fbm(vec2(s.x * 40.0, t * 3.0)) * (1.0 - k); // foam on a wave
  } else {
    // Below: refracted, blurred and tinted by the water.
    float depth = d - lip;
    vec2 wob = vec2(fbm(s * 5.0 + vec2(t * 0.22, 0.0)), fbm(s * 5.0 + vec2(0.0, t * 0.19))) - 0.5;
    vec2 base = px + wob * uRes.y * 0.03;
    float r = (0.003 + depth * 0.014) * uRes.y;
    vec3 acc = vec3(0.0);
    for (int i = 0; i < 12; i++) {
      float a = float(i) * 2.39996;
      float rr = r * sqrt((float(i) + 0.5) / 12.0);
      acc += img(toImg(base + vec2(cos(a), sin(a)) * rr));
    }
    vec3 under = (acc / 12.0) * vec3(0.24, 0.5, 0.54) * 1.25;
    vec3 deep = mix(vec3(0.08, 0.31, 0.36), vec3(0.01, 0.07, 0.12), smoothstep(0.0, 0.7, depth));
    col = mix(under, deep, 0.35 + 0.55 * smoothstep(0.0, 0.55, depth));
    // The underside of the surface catches the sky: a pale sheen right under the line.
    col += vec3(0.55, 0.75, 0.75) * 0.16 * exp(-depth * 16.0);
    // Light from above: caustics close to the surface, slow rays reaching down.
    float ca = fbm(vec2(s.x * 13.0 + t * 0.25, depth * 9.0 - t * 0.5));
    col += vec3(0.55, 0.85, 0.8) * pow(ca, 4.0) * 0.5 * exp(-depth * 5.0);
    float ray = fbm(vec2((s.x - depth * 0.4) * 8.0, t * 0.07));
    col += vec3(0.45, 0.72, 0.72) * pow(ray, 3.0) * 0.26 * exp(-depth * 2.2);
    // Out-of-focus specks of light, thickest just under the surface.
    float b = bokeh(q, 3.4, 1.0, vec2(t * 0.01, -t * 0.025)) + bokeh(q, 6.5, 9.0, vec2(-t * 0.015, -t * 0.04)) * 0.6;
    col += vec3(1.0, 0.96, 0.86) * b * (0.03 + 0.3 * exp(-depth * 4.0));
  }

  // Before the picture: as at the moment you break the surface, blinding daylight above the line
  // and dark water below it, both fading into the picture.
  if (uOpen < 0.999) {
    vec3 daylight = mix(vec3(0.98, 0.97, 0.94), col, 0.12);
    vec3 water = col * vec3(0.09, 0.11, 0.13) + vec3(0.008, 0.025, 0.035);
    vec3 before = mix(daylight, water, smoothstep(-0.012, 0.012, side)); // soft at the line, no hard cut
    col = mix(before, col, reveal);
  }

  // The lens: a soft vignette and film grain.
  col *= 1.0 - 0.28 * pow(length(s - 0.5) * 1.25, 2.2);
  col += (hash(px + fract(t * 7.0) * 91.0) - 0.5) * 0.035;
  gl_FragColor = vec4(col, 1.0);
}
`;

type WaterCameraProps = {
  src: string;
  state: RefObject<WaterState>;
  still?: boolean; // reduced motion: draw once, no time passing
  poster?: boolean; // show the plain picture while the water loads (off when the opening reveals it)
  onReady?: () => void; // the picture has loaded and the first frame is drawn
  className?: string;
};

export function WaterCamera({ src, state, still = false, poster = true, onReady, className = "" }: WaterCameraProps) {
  const readyCallback = useRef(onReady);
  useEffect(() => {
    readyCallback.current = onReady;
  });
  const canvas = useRef<HTMLCanvasElement>(null);
  const plain = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const gl = el.getContext("webgl", { antialias: false, alpha: false, premultipliedAlpha: false });
    if (!gl) {
      if (plain.current) plain.current.style.opacity = "1"; // the plain picture is the fallback
      return;
    }

    const shader = (type: number, source: string) => {
      const sh = gl.createShader(type)!;
      gl.shaderSource(sh, source);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh));
      return sh;
    };
    const prog = gl.createProgram()!;
    gl.attachShader(prog, shader(gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, shader(gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(prog, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const u = (name: string) => gl.getUniformLocation(prog, name);
    const uni = {
      res: u("uRes"), time: u("uTime"), level: u("uLevel"), zoom: u("uZoom"), roll: u("uRoll"),
      surge: u("uSurge"), surgeX: u("uSurgeX"), surgeH: u("uSurgeH"), eye: u("uEye"), glow: u("uGlow"), lightsFrom: u("uLightsFrom"), open: u("uOpen"), tearAngle: u("uTearAngle"), tearY: u("uTearY"), wet: u("uWet"), aspect: u("uImgAspect"), focus: u("uFocus"),
    };

    let ready = false;
    let frame = 0;
    let visible = true;
    const start = performance.now();

    const tex = gl.createTexture();
    const image = new window.Image();
    image.onload = () => {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, image);
      gl.uniform1f(uni.aspect, image.naturalWidth / image.naturalHeight);
      ready = true;
      el.style.opacity = "1";
      draw(performance.now());
      readyCallback.current?.();
    };
    image.src = src;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      el.width = Math.round(el.clientWidth * dpr);
      el.height = Math.round(el.clientHeight * dpr);
      gl.viewport(0, 0, el.width, el.height);
      gl.uniform2f(uni.res, el.width, el.height);
      if (ready && (still || !frame)) draw(performance.now());
    };

    function draw(now: number) {
      if (!ready) return;
      const s = state.current;
      gl!.uniform1f(uni.time, still ? 4 : (now - start) / 1000);
      gl!.uniform1f(uni.level, s.level);
      gl!.uniform1f(uni.zoom, s.zoom);
      gl!.uniform1f(uni.roll, s.roll);
      gl!.uniform1f(uni.surge, s.surge);
      gl!.uniform1f(uni.surgeX, s.surgeX);
      gl!.uniform1f(uni.surgeH, s.surgeHeight ?? 0.42);
      gl!.uniform1f(uni.eye, s.eye ?? 0);
      gl!.uniform1f(uni.glow, s.glow ?? 1);
      gl!.uniform1f(uni.lightsFrom, s.lightsFrom ?? 0);
      gl!.uniform1f(uni.open, s.open ?? 1);
      gl!.uniform1f(uni.tearAngle, s.tearAngle ?? 0);
      gl!.uniform1f(uni.tearY, s.tearY ?? 0.5);
      gl!.uniform1f(uni.wet, s.wet);
      gl!.uniform2f(uni.focus, s.focusX, s.focusY);
      gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);
    }

    const loop = (now: number) => {
      draw(now);
      frame = visible && !still ? requestAnimationFrame(loop) : 0;
    };

    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    // Only run while on screen.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !frame && !still) frame = requestAnimationFrame(loop);
    });
    io.observe(el);
    if (!still) frame = requestAnimationFrame(loop);
    // In still mode the parent may still move the camera (scrolling): redraw on scroll.
    const onScroll = () => still && draw(performance.now());
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    };
  }, [src, state, still]);

  return (
    <div className={`absolute inset-0 ${className}`}>
      {/* The plain picture: shown until the water is drawn, and without WebGL. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={plain} src={src} alt="" style={poster ? undefined : { opacity: 0 }} className="absolute inset-0 size-full object-cover" />
      <canvas
        ref={canvas}
        aria-hidden
        className={`absolute inset-0 size-full opacity-0 ${poster ? "transition-opacity duration-700" : ""}`}
      />
    </div>
  );
}
