/**
 * Pose of the hero 3D model. GSAP ScrollTrigger tweens these numbers and the
 * scene reads them every frame, so nothing here goes through React state.
 */
export interface StagePose {
  x: number;
  y: number;
  scale: number;
  rotX: number;
  rotY: number;
  rotZ: number;
}

export const stage: StagePose & { pointerX: number; pointerY: number } = {
  x: 0,
  y: 0,
  scale: 1,
  rotX: 0.15,
  rotY: -0.6,
  rotZ: 0,
  pointerX: 0,
  pointerY: 0,
};

/** Poses for hero + the three feature callouts, per layout. */
export function getPoses(mobile: boolean): [StagePose, StagePose, StagePose, StagePose] {
  if (mobile) {
    return [
      { x: 0, y: 1.0, scale: 0.5, rotX: 0.2, rotY: -0.55, rotZ: -0.08 },
      { x: 0, y: 0.7, scale: 0.6, rotX: 0.5, rotY: -1.9, rotZ: 0.25 },
      { x: 0, y: 0.7, scale: 0.6, rotX: 0.1, rotY: -3.6, rotZ: -0.1 },
      { x: 0, y: 0.75, scale: 0.55, rotX: 0.35, rotY: -6.9, rotZ: -0.2 },
    ];
  }
  return [
    { x: 1.55, y: 0.05, scale: 0.92, rotX: 0.2, rotY: -0.55, rotZ: -0.08 },
    { x: 1.7, y: 0, scale: 1.05, rotX: 0.55, rotY: -1.9, rotZ: 0.3 },
    { x: -1.7, y: 0.05, scale: 1.05, rotX: 0.1, rotY: -3.65, rotZ: -0.1 },
    { x: 0, y: 0.95, scale: 0.78, rotX: 0.35, rotY: -6.9, rotZ: -0.2 },
  ];
}
