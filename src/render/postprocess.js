/**
 * 吉卜力手繪水彩可開關後處理管線：
 * 低強度柔光 UnrealBloom ＋ 水彩暖色調分級 ＋ 極微弱冷壓水彩紙紋
 */
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';

const WatercolorPostShader = {
  uniforms: {
    tDiffuse: { value: null },
    uResolution: { value: new THREE.Vector2(1280, 720) },
    uStrength: { value: 1.0 },
    uKuwaharaStrength: { value: 0.0 },
    uPaperStrength: { value: 0.015 },
    uWarmTint: { value: new THREE.Vector3(1.03, 1.01, 0.95) },
    uShadowLiftTint: { value: new THREE.Vector3(0.95, 0.99, 1.06) },
    uShadowLiftAdd: { value: new THREE.Vector3(0.014, 0.016, 0.024) },
    uContrastMix: { value: 0.10 },
    uSaturation: { value: 1.0 },
    uVignetteStrength: { value: 0.12 },
    uGodRaysStrength: { value: 0.0 },
    uGodRaysColor: { value: new THREE.Color('#ffe8c4') },
    uLensFlareStrength: { value: 0.0 },
    uChromaticStrength: { value: 0.0 },
    uSunScreenPos: { value: new THREE.Vector2(0.5, 0.75) },
    uSunVisibility: { value: 0.0 },
  },
  vertexShader: /* glsl */ `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: /* glsl */ `
    uniform sampler2D tDiffuse;
    uniform vec2 uResolution;
    uniform float uStrength;
    uniform float uKuwaharaStrength;
    uniform float uPaperStrength;
    uniform vec3 uWarmTint;
    uniform vec3 uShadowLiftTint;
    uniform vec3 uShadowLiftAdd;
    uniform float uContrastMix;
    uniform float uSaturation;
    uniform float uVignetteStrength;
    uniform float uGodRaysStrength;
    uniform vec3 uGodRaysColor;
    uniform float uLensFlareStrength;
    uniform float uChromaticStrength;
    uniform vec2 uSunScreenPos;
    uniform float uSunVisibility;
    varying vec2 vUv;

    float paperGrain(vec2 px) {
      vec2 p1 = floor(px * 0.5);
      vec2 p2 = floor(px * 0.25);
      float n1 = fract(sin(dot(p1, vec2(127.1, 311.7))) * 43758.5453);
      float n2 = fract(sin(dot(p2, vec2(269.5, 183.3))) * 43758.5453);
      return mix(n1, n2, 0.5) - 0.5;
    }

    vec3 kuwaharaSample(vec2 uv, vec2 texel) {
      vec3 m0 = vec3(0.0); vec3 s0 = vec3(0.0);
      vec3 m1 = vec3(0.0); vec3 s1 = vec3(0.0);
      vec3 m2 = vec3(0.0); vec3 s2 = vec3(0.0);
      vec3 m3 = vec3(0.0); vec3 s3 = vec3(0.0);

      for (int j = -2; j <= 0; j++) {
        for (int i = -2; i <= 0; i++) {
          vec3 c0 = texture2D(tDiffuse, uv + vec2(float(i), float(j)) * texel).rgb;
          m0 += c0; s0 += c0 * c0;
          vec3 c1 = texture2D(tDiffuse, uv + vec2(float(-i), float(j)) * texel).rgb;
          m1 += c1; s1 += c1 * c1;
          vec3 c2 = texture2D(tDiffuse, uv + vec2(float(i), float(-j)) * texel).rgb;
          m2 += c2; s2 += c2 * c2;
          vec3 c3 = texture2D(tDiffuse, uv + vec2(float(-i), float(-j)) * texel).rgb;
          m3 += c3; s3 += c3 * c3;
        }
      }

      const float invN = 1.0 / 9.0;
      m0 *= invN; s0 = abs(s0 * invN - m0 * m0);
      m1 *= invN; s1 = abs(s1 * invN - m1 * m1);
      m2 *= invN; s2 = abs(s2 * invN - m2 * m2);
      m3 *= invN; s3 = abs(s3 * invN - m3 * m3);

      float v0 = s0.r + s0.g + s0.b;
      float v1 = s1.r + s1.g + s1.b;
      float v2 = s2.r + s2.g + s2.b;
      float v3 = s3.r + s3.g + s3.b;

      vec3 bestCol = m0;
      float minVar = v0;
      if (v1 < minVar) { minVar = v1; bestCol = m1; }
      if (v2 < minVar) { minVar = v2; bestCol = m2; }
      if (v3 < minVar) { bestCol = m3; }
      return bestCol;
    }

    vec3 computeGodRays(vec2 uv, vec2 sunPos) {
      vec2 delta = (uv - sunPos) * (0.78 / 8.0);
      vec2 coord = uv;
      float illuDecay = 1.0;
      float accum = 0.0;
      for (int i = 0; i < 8; i++) {
        coord -= delta;
        vec2 cUv = clamp(coord, vec2(0.001), vec2(0.999));
        vec3 s = texture2D(tDiffuse, cUv).rgb;
        float sLuma = dot(s, vec3(0.299, 0.587, 0.114));
        float bright = smoothstep(0.66, 0.98, sLuma);
        accum += bright * illuDecay * 0.145;
        illuDecay *= 0.87;
      }
      return uGodRaysColor * accum;
    }

    vec3 computeLensFlare(vec2 uv, vec2 sunPos, float aspect) {
      vec2 diff = uv - sunPos;
      vec2 adiff = vec2(diff.x * aspect, diff.y);
      float dist = length(adiff);
      float coreGlow = exp(-dist * 7.5) * 0.42;
      float anamorphicStreak = exp(-abs(diff.y) * 34.0) * exp(-abs(diff.x) * 2.2) * 0.46;
      float crossMain = (exp(-abs(adiff.x) * 52.0) * exp(-abs(adiff.y) * 5.2) + exp(-abs(adiff.y) * 52.0) * exp(-abs(adiff.x) * 5.2)) * 0.34;
      vec2 diag = vec2(adiff.x + adiff.y, adiff.x - adiff.y) * 0.7071;
      float crossDiag = (exp(-abs(diag.x) * 68.0) * exp(-abs(diag.y) * 7.5) + exp(-abs(diag.y) * 68.0) * exp(-abs(diag.x) * 7.5)) * 0.20;

      vec2 axis = vec2(0.5) - sunPos;
      vec2 g1 = sunPos + axis * 0.55;
      vec2 g2 = sunPos + axis * 1.10;
      vec2 g3 = sunPos + axis * 1.65;
      float d1 = length(vec2((uv.x - g1.x) * aspect, uv.y - g1.y));
      float d2 = length(vec2((uv.x - g2.x) * aspect, uv.y - g2.y));
      float d3 = length(vec2((uv.x - g3.x) * aspect, uv.y - g3.y));

      float ring1 = smoothstep(0.065, 0.015, abs(d1 - 0.055)) * 0.18;
      float disc2 = smoothstep(0.08, 0.0, d2) * 0.14;
      float disc3 = smoothstep(0.045, 0.0, d3) * 0.16;

      vec3 flare = uGodRaysColor * (coreGlow + anamorphicStreak + crossMain + crossDiag);
      flare += vec3(0.45, 0.78, 1.0) * ring1;
      flare += vec3(1.0, 0.74, 0.48) * disc2;
      flare += vec3(0.62, 0.88, 1.0) * disc3;
      return flare;
    }

    void main() {
      vec4 base = texture2D(tDiffuse, vUv);
      vec3 col = base.rgb;
      vec2 d = vUv - vec2(0.5);

      if (uChromaticStrength > 0.0001) {
        float edgeWeight = dot(d, d) * 2.4;
        vec2 offset = d * uChromaticStrength * edgeWeight;
        float r = texture2D(tDiffuse, clamp(vUv + offset, vec2(0.001), vec2(0.999))).r;
        float b = texture2D(tDiffuse, clamp(vUv - offset, vec2(0.001), vec2(0.999))).b;
        col = vec3(r, col.g, b);
      }

      if (uKuwaharaStrength > 0.01) {
        vec2 texel = 1.0 / max(uResolution, vec2(1.0));
        vec3 oilCol = kuwaharaSample(vUv, texel);
        col = mix(col, oilCol, uKuwaharaStrength);
      }

      if (uGodRaysStrength > 0.005 && uSunVisibility > 0.01) {
        col += computeGodRays(vUv, uSunScreenPos) * uGodRaysStrength * uSunVisibility;
      }

      if (uLensFlareStrength > 0.005 && uSunVisibility > 0.01) {
        float aspect = uResolution.x / max(uResolution.y, 1.0);
        col += computeLensFlare(vUv, uSunScreenPos, aspect) * uLensFlareStrength * uSunVisibility;
      }

      float luma = dot(col, vec3(0.299, 0.587, 0.114));
      // 高光暖金柔染 ＋ 暗部透氣冷青提亮（可依主題調整參數）
      vec3 warmLit = col * uWarmTint;
      vec3 airyShadow = mix(col, col * uShadowLiftTint + uShadowLiftAdd, 0.45);
      vec3 graded = mix(airyShadow, warmLit, smoothstep(0.22, 0.78, luma));

      // 輕柔對比與邊角暈影
      graded = mix(graded, smoothstep(vec3(0.0), vec3(1.0), graded), uContrastMix);
      if (abs(uSaturation - 1.0) > 0.005) {
        float gLuma = dot(graded, vec3(0.299, 0.587, 0.114));
        graded = mix(vec3(gLuma), graded, uSaturation);
      }

      float vig = 1.0 - dot(d, d) * uVignetteStrength;
      graded *= clamp(vig, 0.80, 1.0);

      // 微弱水彩冷壓紙紋
      float grain = paperGrain(vUv * uResolution);
      graded += grain * uPaperStrength * uStrength;

      gl_FragColor = vec4(mix(base.rgb, graded, uStrength), base.a);
    }
  `,
};

export function createPostProcessor(renderer, camera, initialScene, { compact = false } = {}) {
  const size = new THREE.Vector2();
  renderer.getSize(size);
  const w = Math.max(1, size.x);
  const h = Math.max(1, size.y);
  const maxDpr = compact ? 1.2 : 1.5;

  const composer = new EffectComposer(renderer);
  composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
  composer.setSize(w, h);

  const renderPass = new RenderPass(initialScene, camera);
  const bloomPass = new UnrealBloomPass(new THREE.Vector2(w, h), 0.2, 0.65, 0.87);
  const watercolorPass = new ShaderPass(WatercolorPostShader);
  watercolorPass.uniforms.uResolution.value.set(w, h);
  const outputPass = new OutputPass();

  composer.addPass(renderPass);
  composer.addPass(bloomPass);
  composer.addPass(watercolorPass);
  composer.addPass(outputPass);

  return {
    applyTheme(theme) {
      const pp = theme?.postprocess || {};
      const u = watercolorPass.uniforms;
      bloomPass.strength = pp.bloomStrength ?? 0.2;
      bloomPass.radius = pp.bloomRadius ?? 0.65;
      bloomPass.threshold = pp.bloomThreshold ?? 0.87;
      u.uKuwaharaStrength.value = pp.kuwaharaStrength ?? 0.0;
      u.uPaperStrength.value = pp.paperStrength ?? 0.015;

      const warmTint = Array.isArray(pp.warmTint) ? pp.warmTint : [1.03, 1.01, 0.95];
      u.uWarmTint.value.set(warmTint[0], warmTint[1], warmTint[2]);
      const shadowTint = Array.isArray(pp.shadowLiftTint) ? pp.shadowLiftTint : [0.95, 0.99, 1.06];
      u.uShadowLiftTint.value.set(shadowTint[0], shadowTint[1], shadowTint[2]);
      const shadowAdd = Array.isArray(pp.shadowLiftAdd) ? pp.shadowLiftAdd : [0.014, 0.016, 0.024];
      u.uShadowLiftAdd.value.set(shadowAdd[0], shadowAdd[1], shadowAdd[2]);

      u.uContrastMix.value = pp.contrastMix ?? 0.10;
      u.uSaturation.value = pp.saturation ?? 1.0;
      u.uVignetteStrength.value = pp.vignetteStrength ?? 0.12;
      u.uGodRaysStrength.value = (pp.godRaysStrength ?? 0.0) * (compact ? 0.5 : 1.0);
      u.uLensFlareStrength.value = pp.lensFlareStrength ?? 0.0;
      u.uChromaticStrength.value = pp.chromaticStrength ?? 0.0;
    },
    updateAtmosphere({ sunScreenPos, sunVisibility, sunColor } = {}) {
      const u = watercolorPass.uniforms;
      if (sunScreenPos && typeof sunScreenPos.x === 'number') {
        u.uSunScreenPos.value.set(sunScreenPos.x, sunScreenPos.y);
      } else if (Array.isArray(sunScreenPos) && sunScreenPos.length >= 2) {
        u.uSunScreenPos.value.set(sunScreenPos[0], sunScreenPos[1]);
      }
      if (Number.isFinite(Number(sunVisibility))) {
        u.uSunVisibility.value = Math.max(0, Math.min(1, Number(sunVisibility)));
      }
      if (sunColor) {
        u.uGodRaysColor.value.set(sunColor);
      }
    },
    render(activeScene) {
      renderPass.scene = activeScene;
      try {
        composer.render();
      } catch {
        renderer.render(activeScene, camera);
      }
    },
    resize(nextW, nextH) {
      const rw = Math.max(1, nextW);
      const rh = Math.max(1, nextH);
      composer.setPixelRatio(Math.min(window.devicePixelRatio || 1, maxDpr));
      composer.setSize(rw, rh);
      bloomPass.resolution.set(rw, rh);
      watercolorPass.uniforms.uResolution.value.set(rw, rh);
    },
    dispose() {
      bloomPass.dispose?.();
      composer.dispose?.();
    },
  };
}
