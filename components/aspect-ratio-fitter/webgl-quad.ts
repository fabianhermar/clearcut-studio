/**
 * Projects a 2D foreground canvas onto a transparent output canvas with true 3D perspective
 * (rotateX, rotateY, rotateZ, offsetZ) using a lightweight WebGL quad shader.
 * Returns null if WebGL is unavailable so caller falls back cleanly to Canvas 2D.
 */
export function renderWebGL3DQuad(
  sourceCanvas: HTMLCanvasElement,
  outW: number,
  outH: number,
  centerX: number,
  centerY: number,
  cardW: number,
  cardH: number,
  rotateXDeg: number,
  rotateYDeg: number,
  rotateZDeg: number,
  offsetZ: number
): HTMLCanvasElement | null {
  try {
    const glCanvas = document.createElement("canvas");
    glCanvas.width = outW;
    glCanvas.height = outH;
    const gl = glCanvas.getContext("webgl", {
      alpha: true,
      premultipliedAlpha: false,
      antialias: true,
      preserveDrawingBuffer: true,
    });
    if (!gl) return null;

    const vsSrc = `
      attribute vec2 aPos;
      attribute vec2 aUv;
      uniform mat4 uMvp;
      varying vec2 vUv;
      void main() {
        vUv = aUv;
        gl_Position = uMvp * vec4(aPos, 0.0, 1.0);
      }
    `;
    const fsSrc = `
      precision mediump float;
      uniform sampler2D uTex;
      varying vec2 vUv;
      void main() {
        gl_FragColor = texture2D(uTex, vUv);
      }
    `;

    const compile = (type: number, src: string) => {
      const s = gl.createShader(type);
      if (!s) return null;
      gl.shaderSource(s, src);
      gl.compileShader(s);
      if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) return null;
      return s;
    };

    const vs = compile(gl.VERTEX_SHADER, vsSrc);
    const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
    if (!vs || !fs) return null;

    const prog = gl.createProgram();
    if (!prog) return null;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
    gl.useProgram(prog);

    const hw = cardW / 2;
    const hh = cardH / 2;
    // Quad vertices in pixel space centered at (0, 0), Y-up
    const verts = new Float32Array([
      -hw, -hh, 0, 1,
       hw, -hh, 1, 1,
      -hw,  hh, 0, 0,
       hw,  hh, 1, 0,
    ]);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, verts, gl.STATIC_DRAW);

    const aPos = gl.getAttribLocation(prog, "aPos");
    const aUv = gl.getAttribLocation(prog, "aUv");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 16, 0);
    gl.enableVertexAttribArray(aUv);
    gl.vertexAttribPointer(aUv, 2, gl.FLOAT, false, 16, 8);

    const tex = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, sourceCanvas);

    // Build column-major 4x4 MVP matrix
    const rx = (rotateXDeg * Math.PI) / 180;
    const ry = (rotateYDeg * Math.PI) / 180;
    const rz = (-rotateZDeg * Math.PI) / 180;

    const mul = (a: number[], b: number[]) => {
      const r = new Array(16).fill(0);
      for (let col = 0; col < 4; col++) {
        for (let row = 0; row < 4; row++) {
          r[col * 4 + row] =
            a[0 * 4 + row] * b[col * 4 + 0] +
            a[1 * 4 + row] * b[col * 4 + 1] +
            a[2 * 4 + row] * b[col * 4 + 2] +
            a[3 * 4 + row] * b[col * 4 + 3];
        }
      }
      return r;
    };

    const cx = Math.cos(rx), sx = Math.sin(rx);
    const cy = Math.cos(ry), sy = Math.sin(ry);
    const cz = Math.cos(rz), sz = Math.sin(rz);

    const matRx = [1, 0, 0, 0, 0, cx, sx, 0, 0, -sx, cx, 0, 0, 0, 0, 1];
    const matRy = [cy, 0, -sy, 0, 0, 1, 0, 0, sy, 0, cy, 0, 0, 0, 0, 1];
    const matRz = [cz, sz, 0, 0, -sz, cz, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];

    const focal = Math.max(outW, outH) * 1.45;
    const zShift = (offsetZ / 100) * focal * 0.72;
    const tx = centerX - outW / 2;
    const ty = outH / 2 - centerY;
    const tz = -focal + zShift;

    const matT = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, tx, ty, tz, 1];

    // Perspective projection matching exact pixel scale at z = -focal
    const near = 10;
    const far = focal * 6;
    const sxProj = (2 * focal) / outW;
    const syProj = (2 * focal) / outH;
    const matProj = [
      sxProj, 0, 0, 0,
      0, syProj, 0, 0,
      0, 0, -(far + near) / (far - near), -1,
      0, 0, (-2 * far * near) / (far - near), 0,
    ];

    const rot = mul(matRz, mul(matRy, matRx));
    const modelView = mul(matT, rot);
    const mvp = mul(matProj, modelView);

    gl.viewport(0, 0, outW, outH);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.uniformMatrix4fv(gl.getUniformLocation(prog, "uMvp"), false, new Float32Array(mvp));
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);

    return glCanvas;
  } catch {
    return null;
  }
}
