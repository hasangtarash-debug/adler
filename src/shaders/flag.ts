// ─────────────────────────────────────────────────────────────
// شیدر پرچم — موج باد روی صفحه‌ی پرچم آلمان
// uniforms: uTime (زمان)، uAmp (دامنه‌ی موج)، uTex (بافت پرچم)
// ─────────────────────────────────────────────────────────────
export const flagVertex = /* glsl */ `
  uniform float uTime;
  uniform float uAmp;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    vUv = uv;
    vec3 pos = position;

    // موج اصلی از سمت میله (x منفی) به سمت آزاد پرچم
    float along = uv.x;
    float w1 = sin(pos.x * 2.2 - uTime * 3.4) * 0.22;
    float w2 = sin(pos.x * 4.6 - uTime * 5.2 + pos.y * 1.6) * 0.09;
    float w3 = sin(pos.x * 7.5 - uTime * 7.0) * 0.035;
    float wave = (w1 + w2 + w3) * uAmp * along;

    pos.z += wave;
    pos.y += wave * 0.12;
    vWave = wave;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`;

export const flagFragment = /* glsl */ `
  uniform sampler2D uTex;
  uniform float uTime;
  varying vec2 vUv;
  varying float vWave;

  void main() {
    // تاب نور روی چین‌ها
    float shade = 0.82 + 0.28 * smoothstep(-0.25, 0.25, vWave);
    float sheen = 0.08 * sin((vUv.x * 10.0) + uTime * 2.0);
    vec4 tex = texture2D(uTex, vUv);
    vec3 col = tex.rgb * shade + sheen;
    gl_FragColor = vec4(col, tex.a);
  }
`;
