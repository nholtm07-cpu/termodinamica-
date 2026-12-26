/**
 * Curvas y duraciones centralizadas (Perfil B: Ritmo Dinámico sobrio).
 * Exclusivamente propiedades de compositor (transform y opacity).
 */
export const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const MOTION_TIMING = {
  functional: 0.2,
  structural: 0.44,
  stagger: 0.055,
  maxStaggerTotal: 0.36,
} as const;
