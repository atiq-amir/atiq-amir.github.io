// Draws the avatar in WebGL from a 4 x 4 sheet of expressions that all share one
// head. The upper face and the mouth are picked separately, so two feelings can
// be blended. The head never moves; only the eyes follow the pointer.
// Coordinates are on a 1024 x 1024 face.

import { EYE_Y } from "./expressions";

const VERTEX = `
attribute vec2 corner;
varying vec2 uv;
void main() {
  uv = vec2(corner.x + 1.0, 1.0 - corner.y) * 0.5;
  gl_Position = vec4(corner, 0.0, 1.0);
}`;

const FRAGMENT = `
precision highp float;
varying vec2 uv;
uniform sampler2D sheet;
uniform sampler2D openings; // where each face's eyes are open
uniform vec4 look;          // left eye x, y, right eye x, y
uniform vec3 tint;
uniform float tinted;
uniform vec2 from;  // upper face, lower face
uniform vec2 to;
uniform float fade;
uniform float blink;
uniform float gazing;
uniform float eyeY;

float bump(vec2 p, vec2 c, vec2 r) {
  vec2 q = (p - c) / r;
  return exp(-dot(q, q));
}

vec4 tile(float index, vec2 p) {
  vec2 cell = vec2(mod(index, 4.0), floor((index + 0.5) / 4.0));
  return texture2D(sheet, (cell + clamp(p / 1024.0, 0.002, 0.998)) / 4.0);
}
vec4 face(vec2 pair, vec2 p) {
  return mix(tile(pair.x, p), tile(pair.y, p), smoothstep(590.0, 660.0, p.y));
}
vec4 sampleAt(vec2 p) { return mix(face(from, p), face(to, p), fade); }

float openTile(float index, vec2 p) {
  vec2 cell = vec2(mod(index, 4.0), floor((index + 0.5) / 4.0));
  return texture2D(openings, (cell + clamp(p / 1024.0, 0.002, 0.998)) / 4.0).r;
}
float openAt(vec2 p) {
  float m = mix(mix(openTile(from.x, p), openTile(from.y, p), step(625.0, p.y)),
                mix(openTile(to.x, p), openTile(to.y, p), step(625.0, p.y)), fade);
  return smoothstep(0.3, 0.7, m);
}

// Draws the whole eyeball: white, iris, pupil and the light caught on it.
vec3 eyeball(vec2 p, vec2 eye, vec2 gaze) {
  vec2 fromEye = (p - eye) / vec2(58.0, 34.0);
  vec3 white = mix(vec3(0.95, 0.92, 0.89), vec3(0.74, 0.62, 0.58), smoothstep(0.45, 1.1, length(fromEye)));

  vec2 q = p - eye - gaze;
  // The iris sits on a ball, so it narrows a little as it turns away.
  q /= vec2(1.0 - abs(gaze.x) * 0.005, 1.0 - abs(gaze.y) * 0.006);
  float r = length(q);

  vec3 iris = mix(vec3(0.36, 0.17, 0.05), vec3(0.52, 0.28, 0.09), smoothstep(12.0, 23.0, r));
  iris += vec3(0.20, 0.11, 0.02) * smoothstep(0.0, 18.0, q.y) * smoothstep(28.0, 16.0, r);
  iris *= 0.93 + 0.07 * sin(atan(q.y, q.x) * 23.0);
  iris = mix(iris, vec3(0.13, 0.06, 0.03), smoothstep(23.0, 28.0, r));
  iris = mix(vec3(0.03, 0.015, 0.01), iris, smoothstep(12.0, 14.5, r));
  vec3 colour = mix(white, iris, smoothstep(29.5, 27.5, r));

  // Reflections stay nearer the light than the iris does.
  colour = mix(colour, vec3(1.0), smoothstep(7.5, 5.5, length(p - eye - gaze * 0.45 - vec2(9.0, -9.0))));
  colour = mix(colour, vec3(1.0, 0.95, 0.9), 0.75 * smoothstep(4.0, 2.0, length(p - eye - gaze * 0.6 - vec2(-10.0, 8.0))));
  return colour;
}

// Rough height of the head: a rounded skull with the nose, brow and cheeks raised.
float heightAt(vec2 p) {
  vec2 d = (p - vec2(512.0, 530.0)) / vec2(340.0, 470.0);
  return 260.0 * sqrt(max(0.0, 1.0 - dot(d, d)))
    + 46.0 * bump(p, vec2(512.0, 630.0), vec2(55.0, 75.0))
    + 22.0 * (bump(p, vec2(400.0, 470.0), vec2(90.0, 40.0)) + bump(p, vec2(626.0, 470.0), vec2(90.0, 40.0)))
    + 18.0 * (bump(p, vec2(375.0, 650.0), vec2(75.0, 65.0)) + bump(p, vec2(650.0, 650.0), vec2(75.0, 65.0)));
}

void main() {
  vec2 p = uv * 1024.0;
  vec4 colour = sampleAt(p);
  float lum = dot(colour.rgb, vec3(0.3, 0.6, 0.1)) / max(colour.a, 0.001);

  for (int i = 0; i < 2; i++) {
    vec2 eye = vec2(i == 0 ? 403.0 : 627.0, eyeY);
    if (abs(p.x - eye.x) > 75.0 || abs(p.y - eye.y - 8.0) > 66.0 || gazing < 0.01) continue;
    vec2 gaze = i == 0 ? look.xy : look.zw;

    float open = openAt(p);
    if (open < 0.01) continue;

    // The lid follows the eye's own curve downwards as it closes, and rests a
    // little lower when he looks down.
    float closed = max(blink, max(gaze.y, 0.0) * 0.015);
    float seen = openAt(p - vec2(0.0, closed * 58.0));

    vec3 ball = eyeball(p, eye, gaze);
    // Shade cast by the upper lid, then the lash line along its edge.
    ball *= 1.0 - 0.3 * (1.0 - openAt(p - vec2(0.0, closed * 58.0 + 13.0)));
    ball = mix(ball, vec3(0.13, 0.07, 0.05), 0.85 * (1.0 - openAt(p - vec2(0.0, closed * 58.0 + 5.0))));

    // Lid skin comes from the cheek below the eye.
    vec4 skin = sampleAt(vec2(eye.x + (p.x - eye.x) * 0.4, eye.y + 84.0 + (p.y - eye.y) * 0.2));
    vec3 lid = skin.rgb * (0.86 + 0.12 * smoothstep(-36.0, 20.0, p.y - eye.y));
    vec3 inside = mix(lid, ball, seen);
    // Lashes on the edge of a moving lid.
    inside = mix(inside, vec3(0.13, 0.07, 0.05), min(1.0, blink * 2.0) * (1.0 - smoothstep(0.0, 0.45, abs(seen - 0.5))) * open);

    colour.rgb = mix(colour.rgb, inside, open * gazing);
  }

  // Near the end of a blink, his own painted closed lids take over.
  float shutting = smoothstep(0.45, 0.85, blink) * gazing;
  if (shutting > 0.0) {
    for (int i = 0; i < 2; i++) {
      vec2 eye = vec2(i == 0 ? 403.0 : 627.0, eyeY);
      float near = 1.0 - smoothstep(0.75, 1.0, length((p - eye - vec2(0.0, 2.0)) / vec2(78.0, 44.0)));
      if (near > 0.0) colour = mix(colour, tile(14.0, p + vec2(0.0, 533.0 - eyeY)), near * shutting);
    }
  }

  if (colour.a > 0.0) {
    vec3 rgb = colour.rgb / colour.a;

    // Hair is the dark mass above the brows and down the temples.
    float region = max(
      1.0 - smoothstep(400.0, 450.0, p.y),
      (1.0 - smoothstep(520.0, 580.0, p.y)) * smoothstep(175.0, 215.0, abs(p.x - 512.0)));
    float hair = region * (1.0 - smoothstep(0.3, 0.42, lum)) * tinted;
    rgb = mix(rgb, tint * (0.35 + lum * 3.2), hair);

    // Fixed studio lighting, key light up and to the left.
    vec2 e = vec2(6.0, 0.0);
    vec3 normal = normalize(vec3(
      heightAt(p - e.xy) - heightAt(p + e.xy),
      heightAt(p + e.yx) - heightAt(p - e.yx),
      19.2));
    vec3 key = normalize(vec3(-0.45, 0.5, 0.75));
    float diffuse = max(dot(normal, key), 0.0);
    rgb *= mix(vec3(0.82, 0.79, 0.84), vec3(1.16, 1.11, 1.06), diffuse);
    float shine = pow(max(dot(normal, normalize(key + vec3(0.0, 0.0, 1.0))), 0.0), 28.0);
    rgb += shine * 0.09 * smoothstep(0.15, 0.7, rgb.r);

    // A faint warm rim on the edge facing away from the key.
    vec2 away = normalize(vec2(-key.x, key.y * 0.3));
    rgb += (1.0 - sampleAt(p + away * 12.0).a) * vec3(0.10, 0.065, 0.035);

    colour.rgb = clamp(rgb, 0.0, 1.0) * colour.a;
  }

  gl_FragColor = colour;
}`;

const NAMES = ["sheet", "openings", "look", "tint", "tinted", "from", "to", "fade", "blink", "gazing", "eyeY"];

// Returns { draw(state) }, or null without WebGL.
export function createAvatar(canvas, image, openings) {
  const gl = canvas.getContext("webgl", { premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]]) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);

  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const corner = gl.getAttribLocation(program, "corner");
  gl.enableVertexAttribArray(corner);
  gl.vertexAttribPointer(corner, 2, gl.FLOAT, false, 0, 0);

  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
  [image, openings].forEach((source, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  });

  const at = Object.fromEntries(NAMES.map((name) => [name, gl.getUniformLocation(program, name)]));

  gl.uniform1i(at.sheet, 0);
  gl.uniform1i(at.openings, 1);

  return {
    draw(state) {
      const size = Math.round(canvas.clientWidth * Math.min(window.devicePixelRatio, 2));
      if (canvas.width !== size) canvas.width = canvas.height = size;
      gl.viewport(0, 0, size, size);
      gl.uniform4fv(at.look, state.look);
      gl.uniform1f(at.eyeY, EYE_Y[state.from[0]] * (1 - state.fade) + EYE_Y[state.to[0]] * state.fade);
      gl.uniform2fv(at.from, state.from);
      gl.uniform2fv(at.to, state.to);
      gl.uniform3fv(at.tint, state.tint ?? [0, 0, 0]);
      gl.uniform1f(at.tinted, state.tint ? 1 : 0);
      for (const name of ["fade", "blink", "gazing"]) gl.uniform1f(at[name], state[name]);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}
