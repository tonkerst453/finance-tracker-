import React, { useEffect, useRef, useMemo } from 'react';

interface LineWavesProps {
  speed?: number;
  innerLineCount?: number;
  outerLineCount?: number;
  warpIntensity?: number;
  rotation?: number;
  edgeFadeWidth?: number;
  colorCycleSpeed?: number;
  brightness?: number;
  color1?: string;
  color2?: string;
  color3?: string;
  enableMouseInteraction?: boolean;
  mouseInfluence?: number;
  externalMouse?: { x: number; y: number } | null;
}

export default function LineWaves({
  speed = 0.3,
  innerLineCount = 32,
  outerLineCount = 36,
  warpIntensity = 1.0,
  rotation = -45,
  edgeFadeWidth = 0.0,
  colorCycleSpeed = 1.0,
  brightness = 0.2,
  color1 = '#ffffff',
  color2 = '#00aaff',
  color3 = '#ff66cc',
  enableMouseInteraction = true,
  mouseInfluence = 2.0,
  externalMouse = null,
}: LineWavesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  const timeRef = useRef(0);
  const mouseRef = useRef({ x: 0.5, y: 0.5 });

  // Convert hex color to RGB
  const hexToRgb = (hex: string): [number, number, number] => {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    if (!result) return [1, 1, 1];
    return [
      parseInt(result[1], 16) / 255,
      parseInt(result[2], 16) / 255,
      parseInt(result[3], 16) / 255,
    ];
  };

  const colors = useMemo(
    () => ({
      color1: hexToRgb(color1),
      color2: hexToRgb(color2),
      color3: hexToRgb(color3),
    }),
    [color1, color2, color3]
  );

  // Update mouse position from external source or internal tracking
  useEffect(() => {
    if (externalMouse) {
      mouseRef.current = { x: externalMouse.x, y: externalMouse.y };
    }
  }, [externalMouse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Animation loop
    const animate = () => {
      timeRef.current += speed * 0.016; // Assuming ~60fps

      // Clear canvas
      ctx.fillStyle = `rgba(20, 20, 22, 1)`;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const maxRadius = Math.sqrt(centerX ** 2 + centerY ** 2);

      // Draw inner lines
      for (let i = 0; i < innerLineCount; i++) {
        const angle = (i / innerLineCount) * Math.PI * 2 + (rotation * Math.PI) / 180;
        drawLine(
          ctx,
          centerX,
          centerY,
          angle,
          maxRadius * 0.4,
          i,
          innerLineCount,
          colors,
          timeRef.current,
          brightness,
          colorCycleSpeed,
          warpIntensity,
          mouseRef.current,
          mouseInfluence,
          canvas.width,
          canvas.height
        );
      }

      // Draw outer lines
      for (let i = 0; i < outerLineCount; i++) {
        const angle = (i / outerLineCount) * Math.PI * 2 + (rotation * Math.PI) / 180;
        drawLine(
          ctx,
          centerX,
          centerY,
          angle,
          maxRadius * 0.6,
          i,
          outerLineCount,
          colors,
          timeRef.current,
          brightness,
          colorCycleSpeed,
          warpIntensity,
          mouseRef.current,
          mouseInfluence,
          canvas.width,
          canvas.height
        );
      }

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [
    speed,
    innerLineCount,
    outerLineCount,
    warpIntensity,
    rotation,
    brightness,
    colorCycleSpeed,
    colors,
    mouseInfluence,
  ]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 0 }}
      aria-hidden="true"
    />
  );
}

function drawLine(
  ctx: CanvasRenderingContext2D,
  centerX: number,
  centerY: number,
  angle: number,
  radius: number,
  index: number,
  totalLines: number,
  colors: { color1: [number, number, number]; color2: [number, number, number]; color3: [number, number, number] },
  time: number,
  brightness: number,
  colorCycleSpeed: number,
  warpIntensity: number,
  mouse: { x: number; y: number },
  mouseInfluence: number,
  canvasWidth: number,
  canvasHeight: number
) {
  const points: [number, number][] = [];
  const segments = 100;

  // Calculate mouse distance influence
  const dx = mouse.x - 0.5;
  const dy = mouse.y - 0.5;
  const mouseDist = Math.sqrt(dx * dx + dy * dy);
  const mouseAngle = Math.atan2(dy, dx);
  const angleToMouse = angle - mouseAngle;
  const mouseWarp = Math.cos(angleToMouse * 2) * (1 - mouseDist) * warpIntensity * mouseInfluence;

  for (let i = 0; i <= segments; i++) {
    const t = i / segments;
    const dist = radius * t;

    // Wave animation
    const wave = Math.sin(t * Math.PI * 4 - time * colorCycleSpeed) * 0.15;
    const waveInfluence = Math.sin(time * colorCycleSpeed + index * 0.1) * 0.1;

    // Apply mouse distortion
    const distortedDist = dist + wave * radius + mouseWarp * radius * (1 - t);

    const x = centerX + Math.cos(angle) * distortedDist;
    const y = centerY + Math.sin(angle) * distortedDist;

    points.push([x, y]);
  }

  // Draw line with gradient
  const colorPhase = (time * colorCycleSpeed + index * 0.05) % (Math.PI * 2);
  const r1 = colors.color1[0];
  const g1 = colors.color1[1];
  const b1 = colors.color1[2];
  const r2 = colors.color2[0];
  const g2 = colors.color2[1];
  const b2 = colors.color2[2];

  // Interpolate between colors based on phase
  const phase = (Math.sin(colorPhase) + 1) / 2;
  const r = r1 + (r2 - r1) * phase;
  const g = g1 + (g2 - g1) * phase;
  const b = b1 + (b2 - b1) * phase;

  const alpha = brightness * (0.3 + 0.7 * Math.sin(time * colorCycleSpeed + index * 0.2));

  ctx.strokeStyle = `rgba(${Math.round(r * 255)}, ${Math.round(g * 255)}, ${Math.round(b * 255)}, ${alpha})`;
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  ctx.beginPath();
  ctx.moveTo(points[0][0], points[0][1]);
  for (let i = 1; i < points.length; i++) {
    ctx.lineTo(points[i][0], points[i][1]);
  }
  ctx.stroke();
}
