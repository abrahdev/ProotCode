export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;
export const DURATION_IN_FRAMES = 330;

export interface SceneRange {
  readonly start: number;
  readonly end: number;
}

export const SCENES = {
  S1_APPEAR: { start: 0, end: 34 },
  S2_ROTATE: { start: 34, end: 78 },
  S3_LANDSCAPE: { start: 78, end: 94 },
  S4_TERMINAL_VSCODE: { start: 94, end: 170 },
  S5_FLIP_MORPH: { start: 170, end: 214 },
  S6_QUEST_ROTATE: { start: 214, end: 230 },
  S7_SPEED_ZOOM: { start: 230, end: 244 },
  S8_FLOATING_VR: { start: 242, end: 294 },
  S9_OUTRO_FUSION: { start: 294, end: 330 },
} as const satisfies Record<string, SceneRange>;

export const BEATS = {
  S2_OVER_END: 48,
  S4_PAN_START: 126,
  S4_PAN_END: 138,
  S5_MORPH_SWAP: 178,
  S5_MORPH_END: 186,
  S6_DEVELOP_END: 230,
} as const;
