import { Easing, SpringConfig } from 'remotion';

export const EASE_APPLE_OUT = Easing.bezier(0.12, 0.94, 0.2, 1);
export const EASE_WHIP_IN_OUT = Easing.bezier(0.83, 0, 0.17, 1);
export const EASE_QUINT_IN_OUT = Easing.bezier(0.76, 0, 0.24, 1);
export const EASE_MAGNETIC_IN = Easing.bezier(0.7, 0, 0.92, 0.28);
export const EASE_ANTICIPATE = Easing.bezier(0.42, 0, 0.58, 1);
export const EASE_SMOOTH_CROSS = Easing.bezier(0.45, 0, 0.55, 1);
export const EASE_TEXT_ENTER = Easing.bezier(0.19, 1, 0.22, 1);
export const EASE_TEXT_EXIT = Easing.bezier(0.64, 0, 0.78, 0);

export const SPRING_SPATIAL_WINDOW: Partial<SpringConfig> = {
  damping: 16,
  stiffness: 135,
  mass: 0.85,
};

export const SPRING_LOGO_POP: Partial<SpringConfig> = {
  damping: 13,
  stiffness: 195,
  mass: 0.72,
};

export const SPRING_QUEST_SETTLE: Partial<SpringConfig> = {
  damping: 18,
  stiffness: 145,
  mass: 0.9,
};
