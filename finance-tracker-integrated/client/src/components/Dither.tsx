import { useEffect, useRef, type CSSProperties } from "react";
import "./Dither.css";

type DitherProps = {
  waveColor?: string;
  backgroundColor?: string;
  colorNum?: number;
  pixelSize?: number;
  waveSpeed?: number;
  waveFrequency?: number;
  waveAmplitude?: number;
  mouseEffect?: "erase" | "reveal" | "ripple";
  mouseRadius?: number;
  mouseStrength?: number;
  disableAnimation?: boolean;
  className?: string;
  style?: CSSProperties;
};

const VERTEX_SHADER = `#version 300 es
in vec2 aPosition;
void main() {
  gl_Position = vec4(aPosition, 0.0, 1.0);
}`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform float uPixelSize;
uniform float uColorNum;
uniform float uWaveFrequency;
uniform float uWaveAmplitude;
uniform float uMouseRadius;
uniform float uMouseStrength;
uniform int uMouseEffect;
uniform int uPointerInside;
uniform vec3 uWaveColor;
uniform vec3 uBackgroundColor;
out vec4 outColor;

const float bayer[16] = float[16](
  0.0 / 16.0, 8.0 / 16.0, 2.0 / 16.0, 10.0 / 16.0,
  12.0 / 16.0, 4.0 / 16.0, 14.0 / 16.0, 6.0 / 16.0,
  3.0 / 16.0, 11.0 / 16.0, 1.0 / 16.0, 9.0 / 16.0,
  15.0 / 16.0, 7.0 / 16.0, 13.0 / 16.0, 5.0 / 16.0
);

float threshold(vec2 cell) {
  ivec2 point = ivec2(mod(cell, 4.0));
  return bayer[point.y * 4 + point.x];
}

void main() {
  vec2 pixel = floor(gl_FragCoord.xy / uPixelSize);
  vec2 uv = gl_FragCoord.xy / uResolution;
  float time = uTime;
  float frequency = uWaveFrequency;
  float waveA = sin(uv.x * frequency * 8.0 + sin(uv.y * frequency * 4.0 + time) * 1.8 + time);
  float waveB = cos(uv.y * frequency * 6.0 - sin(uv.x * frequency * 3.0 - time * 0.7) * 1.5);
  float wave = clamp(0.5 + (waveA + waveB) * 0.25 * uWaveAmplitude, 0.0, 1.0);

  if (uPointerInside == 1) {
    float aspect = uResolution.x / uResolution.y;
    float distanceToPointer = length((uv - uPointer) * vec2(aspect, 1.0));
    float touch = 1.0 - smoothstep(0.0, uMouseRadius, distanceToPointer);
    if (uMouseEffect == 0) wave -= touch * 0.5 * uMouseStrength;
    if (uMouseEffect == 1) wave += touch * 0.5 * uMouseStrength;
    if (uMouseEffect == 2) {
      wave += sin(distanceToPointer * 90.0 - time * 7.0) * touch * 0.12 * uMouseStrength;
    }
  }

  float levels = max(uColorNum - 1.0, 1.0);
  float scaled = clamp(wave, 0.0, 1.0) * levels;
  float lower = floor(scaled);
  float shade = (lower + step(threshold(pixel), fract(scaled))) / levels;
  outColor = vec4(mix(uBackgroundColor, uWaveColor, shade), 1.0);
}`;

type Color = [number, number, number];

function parseColor(value: string): Color {
  const context = document.createElement("canvas").getContext("2d", {
    willReadFrequently: true,
  });
  if (!context) return [0, 0, 0];

  context.fillStyle = value;
  context.fillRect(0, 0, 1, 1);
  const pixel = context.getImageData(0, 0, 1, 1).data;
  const red = pixel[0] ?? 0;
  const green = pixel[1] ?? 0;
  const blue = pixel[2] ?? 0;
  return [red / 255, green / 255, blue / 255];
}

function createProgram(gl: WebGL2RenderingContext) {
  const compileShader = (type: number, source: string) => {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return shader;
    console.error("Dither shader compilation failed:", gl.getShaderInfoLog(shader));
    gl.deleteShader(shader);
    return null;
  };

  const vertex = compileShader(gl.VERTEX_SHADER, VERTEX_SHADER);
  const fragment = compileShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  if (!vertex || !fragment) {
    if (vertex) gl.deleteShader(vertex);
    if (fragment) gl.deleteShader(fragment);
    return null;
  }

  const program = gl.createProgram();
  if (!program) {
    gl.deleteShader(vertex);
    gl.deleteShader(fragment);
    return null;
  }

  gl.attachShader(program, vertex);
  gl.attachShader(program, fragment);
  gl.bindAttribLocation(program, 0, "aPosition");
  gl.linkProgram(program);
  gl.deleteShader(vertex);
  gl.deleteShader(fragment);

  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    console.error("Dither program linking failed:", gl.getProgramInfoLog(program));
    gl.deleteProgram(program);
    return null;
  }

  return program;
}

export default function Dither({
  waveColor = "#d99a2b",
  backgroundColor = "#080b12",
  colorNum = 4,
  pixelSize = 3,
  waveSpeed = 0.025,
  waveFrequency = 2.6,
  waveAmplitude = 0.28,
  mouseEffect = "reveal",
  mouseRadius = 0.42,
  mouseStrength = 0.45,
  disableAnimation = false,
  className = "",
  style,
}: DitherProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl2", {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
    });
    if (!container || !canvas || !gl) {
      console.error("Dither background requires WebGL 2 support.");
      return;
    }

    const program = createProgram(gl);
    const buffer = gl.createBuffer();
    if (!program || !buffer) {
      if (program) gl.deleteProgram(program);
      if (buffer) gl.deleteBuffer(buffer);
      return;
    }

    const vao = gl.createVertexArray();
    if (!vao) {
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
      return;
    }

    gl.bindVertexArray(vao);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 3, -1, -1, 3]),
      gl.STATIC_DRAW
    );
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

    const uniforms = {
      resolution: gl.getUniformLocation(program, "uResolution"),
      pointer: gl.getUniformLocation(program, "uPointer"),
      time: gl.getUniformLocation(program, "uTime"),
      pixelSize: gl.getUniformLocation(program, "uPixelSize"),
      colorNum: gl.getUniformLocation(program, "uColorNum"),
      waveFrequency: gl.getUniformLocation(program, "uWaveFrequency"),
      waveAmplitude: gl.getUniformLocation(program, "uWaveAmplitude"),
      mouseRadius: gl.getUniformLocation(program, "uMouseRadius"),
      mouseStrength: gl.getUniformLocation(program, "uMouseStrength"),
      mouseEffect: gl.getUniformLocation(program, "uMouseEffect"),
      pointerInside: gl.getUniformLocation(program, "uPointerInside"),
      waveColor: gl.getUniformLocation(program, "uWaveColor"),
      backgroundColor: gl.getUniformLocation(program, "uBackgroundColor"),
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const effect = { erase: 0, reveal: 1, ripple: 2 }[mouseEffect];
    let ratio = 1;
    let time = 0;
    let frameId = 0;
    let lastFrame = 0;
    let pointerX = 0.5;
    let pointerY = 0.5;
    let pointerInside = false;
    const waveRgb = parseColor(waveColor);
    const backgroundRgb = parseColor(backgroundColor);

    const render = () => {
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      gl.uniform2f(uniforms.resolution, canvas.width, canvas.height);
      gl.uniform2f(uniforms.pointer, pointerX, 1 - pointerY);
      gl.uniform1f(uniforms.time, time);
      gl.uniform1f(uniforms.pixelSize, Math.max(1, pixelSize * ratio));
      gl.uniform1f(uniforms.colorNum, Math.max(2, colorNum));
      gl.uniform1f(uniforms.waveFrequency, waveFrequency);
      gl.uniform1f(uniforms.waveAmplitude, waveAmplitude);
      gl.uniform1f(uniforms.mouseRadius, Math.max(0.001, mouseRadius));
      gl.uniform1f(uniforms.mouseStrength, Math.max(0, mouseStrength));
      gl.uniform1i(uniforms.mouseEffect, effect);
      gl.uniform1i(uniforms.pointerInside, pointerInside ? 1 : 0);
      gl.uniform3fv(uniforms.waveColor, waveRgb);
      gl.uniform3fv(uniforms.backgroundColor, backgroundRgb);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const animate = (now: number) => {
      frameId = 0;
      const delta = lastFrame ? Math.min((now - lastFrame) / 1000, 0.05) : 0;
      lastFrame = now;
      if (!disableAnimation && !reducedMotion) time += delta * (waveSpeed * 60);
      render();
      if (!disableAnimation && !reducedMotion) {
        frameId = requestAnimationFrame(animate);
      }
    };

    const wake = () => {
      if (frameId) return;
      if (disableAnimation || reducedMotion) {
        render();
        return;
      }
      frameId = requestAnimationFrame(animate);
    };

    const resize = () => {
      const width = Math.max(1, container.clientWidth);
      const height = Math.max(1, container.clientHeight);
      ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(width * ratio));
      canvas.height = Math.max(1, Math.round(height * ratio));
      render();
      wake();
    };

    const onPointerMove = (event: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = (event.clientX - rect.left) / Math.max(rect.width, 1);
      pointerY = (event.clientY - rect.top) / Math.max(rect.height, 1);
      pointerInside =
        pointerX >= 0 && pointerX <= 1 && pointerY >= 0 && pointerY <= 1;
      wake();
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    resize();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      gl.deleteProgram(program);
      gl.deleteBuffer(buffer);
      gl.deleteVertexArray(vao);
    };
  }, [
    backgroundColor,
    colorNum,
    disableAnimation,
    mouseEffect,
    mouseRadius,
    mouseStrength,
    pixelSize,
    waveAmplitude,
    waveColor,
    waveFrequency,
    waveSpeed,
  ]);

  return (
    <div
      ref={containerRef}
      className={`dither-container${className ? ` ${className}` : ""}`}
      style={style}
    >
      <canvas ref={canvasRef} className="dither-canvas" aria-hidden="true" />
    </div>
  );
}
