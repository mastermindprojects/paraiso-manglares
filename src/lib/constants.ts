export const PHONE = '529999999999';

export const EASE_SMOOTH = [0.25, 0, 0, 1] as [number, number, number, number];
export const EASE_BOUNCE = [0.5, 0, 0.25, 1] as [number, number, number, number];
export const EASE_OUT = [0.16, 1, 0.3, 1] as [number, number, number, number];
export const EASE_DRAMATIC = [0.22, 1, 0.36, 1] as [number, number, number, number];
export const EASE_SPRING = { type: 'spring' as const, stiffness: 50, damping: 15 };
export const EASE_SPRING_BOUNCE = { type: 'spring' as const, stiffness: 80, damping: 10, mass: 0.8 };

export const DEFAULT_STAGGER = 0.05;
export const PARALLAX_OFFSET = 300;
export const PARALLAX_SCALE = 0.85;
