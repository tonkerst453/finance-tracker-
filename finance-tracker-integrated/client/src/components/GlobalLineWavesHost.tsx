import React, { useMemo } from 'react';
import LineWaves from './LineWaves';
import { useVisuals } from '@/contexts/VisualsContext';

export default function GlobalLineWavesHost() {
  const { mouse, settings, getMergedOverrides } = useVisuals();

  if (!settings.enabled) {
    return null;
  }

  const overrides = getMergedOverrides();

  const props = useMemo(
    () => ({
      speed: overrides.speed ?? settings.speed,
      innerLineCount: overrides.innerLineCount ?? settings.innerLineCount,
      outerLineCount: overrides.outerLineCount ?? settings.outerLineCount,
      warpIntensity: overrides.warpIntensity ?? settings.warpIntensity,
      rotation: overrides.rotation ?? settings.rotation,
      edgeFadeWidth: overrides.edgeFadeWidth ?? settings.edgeFadeWidth,
      colorCycleSpeed: overrides.colorCycleSpeed ?? settings.colorCycleSpeed,
      brightness: overrides.brightness ?? settings.brightness,
      color1: overrides.color1 ?? settings.color1,
      color2: overrides.color2 ?? settings.color2,
      color3: overrides.color3 ?? settings.color3,
      enableMouseInteraction: true,
      mouseInfluence: overrides.mouseInfluence ?? settings.mouseInfluence,
      externalMouse: mouse,
    }),
    [mouse, settings, overrides]
  );

  return (
    <div className="global-line-waves fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
      <LineWaves {...props} />
    </div>
  );
}
