import {
  EMERALD,
  FONT_DISPLAY,
  FONT_MONO,
  FONT_SANS,
  INK,
  SIGNAL_RED,
  SURFACE_DARK,
  SURFACE_ELEVATED,
  SURFACE_PANEL,
  TEXT_MUTED,
  WHITE,
} from './theme';

export type ScreenMode = 'splash' | 'terminal' | 'vscode';

interface StyledSpan {
  text: string;
  color: string;
  bold?: boolean;
}

const clamp01 = (value: number): number => Math.max(0, Math.min(1, value));

const easeOutCubic = (value: number): number => 1 - Math.pow(1 - clamp01(value), 3);

const drawRoundedRect = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number,
): void => {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + w - radius, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
  ctx.lineTo(x + w, y + h - radius);
  ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
  ctx.lineTo(x + radius, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.closePath();
};

const drawProotCodeMarkOnCanvas = (
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  splitProgress: number,
  bgColor: string = SIGNAL_RED,
  slashColor: string = WHITE,
): void => {
  const scale = size / 1024;
  const clampedSplit = clamp01(splitProgress);
  const offset = 30 * clampedSplit;
  const halfGap = 22 * clampedSplit;
  const topHeight = 512 - halfGap;
  const bottomY = 512 + halfGap;
  const bottomHeight = 1024 - bottomY;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(scale, scale);

  drawRoundedRect(ctx, 0, 0, 1024, 1024, 230);
  ctx.fillStyle = bgColor;
  ctx.fill();

  const drawSlashHalf = (clipY: number, clipH: number, dx: number): void => {
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, clipY, 1024, clipH);
    ctx.clip();
    ctx.translate(dx, 0);
    ctx.beginPath();
    ctx.moveTo(237, 824);
    ctx.lineTo(387, 824);
    ctx.lineTo(787, 200);
    ctx.lineTo(637, 200);
    ctx.closePath();
    ctx.fillStyle = slashColor;
    ctx.fill();
    ctx.restore();
  };

  drawSlashHalf(0, topHeight, offset);
  drawSlashHalf(bottomY, bottomHeight, -offset);

  ctx.restore();
};

const drawSpans = (
  ctx: CanvasRenderingContext2D,
  spans: StyledSpan[],
  x: number,
  y: number,
  fontSize: number,
  fontFamily: string,
  maxChars?: number,
): number => {
  let cursorX = x;
  let remaining = maxChars === undefined ? Infinity : maxChars;

  for (const span of spans) {
    if (remaining <= 0) {
      break;
    }
    const visibleText =
      remaining === Infinity ? span.text : span.text.slice(0, remaining);
    remaining -= visibleText.length;
    ctx.font = `${span.bold ? '700' : '500'} ${fontSize}px ${fontFamily}`;
    ctx.fillStyle = span.color;
    ctx.fillText(visibleText, cursorX, y);
    cursorX += ctx.measureText(visibleText).width;
  }

  return cursorX;
};

export const createScreenCanvas = (
  width: number,
  height: number,
): HTMLCanvasElement => {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
};

export const drawProotCodeSplash = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  progress: number,
): void => {
  const p = clamp01(progress);
  const logoAppear = easeOutCubic(clamp01(p * 1.35));
  const split = easeOutCubic(clamp01((p - 0.12) / 0.65));
  const textAppear = easeOutCubic(clamp01((p - 0.3) / 0.55));

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = WHITE;
  ctx.fillRect(0, 0, width, height);

  const glow = ctx.createRadialGradient(
    width / 2,
    height * 0.44,
    0,
    width / 2,
    height * 0.44,
    width * 0.65,
  );
  glow.addColorStop(0, 'rgba(245, 45, 73, 0.06)');
  glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, width, height);

  const baseSize = Math.min(width, height) * 0.34;
  const logoSize = baseSize * (0.86 + 0.14 * logoAppear);
  const logoX = (width - logoSize) / 2;
  const logoY = height * 0.43 - logoSize / 2;

  ctx.save();
  ctx.globalAlpha = logoAppear;
  ctx.shadowColor = 'rgba(245, 45, 73, 0.22)';
  ctx.shadowBlur = logoSize * 0.18;
  ctx.shadowOffsetY = logoSize * 0.07;
  drawProotCodeMarkOnCanvas(ctx, logoX, logoY, logoSize, split);
  ctx.restore();

  const titleSize = Math.round(Math.min(width, height) * 0.082);
  const subSize = Math.round(Math.min(width, height) * 0.025);
  const textOffsetY = (1 - textAppear) * (height * 0.015);
  const titleY = logoY + logoSize + titleSize * 1.45 + textOffsetY;

  ctx.save();
  ctx.globalAlpha = textAppear;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `800 ${titleSize}px ${FONT_DISPLAY}`;
  ctx.fillStyle = INK;
  ctx.fillText('ProotCode', width / 2, titleY);

  ctx.font = `500 ${subSize}px ${FONT_MONO}`;
  ctx.fillStyle = TEXT_MUTED;
  ctx.fillText('LINUX ON ANDROID · ZERO ROOT', width / 2, titleY + subSize * 2.1);
  ctx.restore();
};

export const drawUbuntuTerminal = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  frame: number,
  fps: number,
): void => {
  const s = Math.min(width / 2048, height / 1024);
  const safeFps = Math.max(1, fps);
  const t = Math.max(0, frame) / safeFps;
  const cursorVisible = Math.floor(Math.max(0, frame) / 12) % 2 === 0;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = SURFACE_DARK;
  ctx.fillRect(0, 0, width, height);

  const tabBarHeight = 104 * s;
  ctx.fillStyle = SURFACE_PANEL;
  ctx.fillRect(0, 0, width, tabBarHeight);
  ctx.fillStyle = '#27272E';
  ctx.fillRect(0, tabBarHeight - 2 * s, width, 2 * s);

  drawProotCodeMarkOnCanvas(ctx, 40 * s, 26 * s, 52 * s, 1);

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';

  const tabY = 22 * s;
  const tabH = 60 * s;

  drawRoundedRect(ctx, 120 * s, tabY, 224 * s, tabH, 14 * s);
  ctx.fillStyle = SIGNAL_RED;
  ctx.fill();

  ctx.beginPath();
  ctx.arc(154 * s, tabY + tabH / 2, 7 * s, 0, Math.PI * 2);
  ctx.fillStyle = WHITE;
  ctx.fill();

  ctx.font = `700 ${28 * s}px ${FONT_MONO}`;
  ctx.fillStyle = WHITE;
  ctx.fillText('ubuntu', 178 * s, tabY + tabH / 2 + 1 * s);

  drawRoundedRect(ctx, 362 * s, tabY, 206 * s, tabH, 14 * s);
  ctx.fillStyle = '#222229';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(394 * s, tabY + tabH / 2, 7 * s, 0, Math.PI * 2);
  ctx.fillStyle = '#60A5FA';
  ctx.fill();

  ctx.font = `500 ${28 * s}px ${FONT_MONO}`;
  ctx.fillStyle = TEXT_MUTED;
  ctx.fillText('debian', 418 * s, tabY + tabH / 2 + 1 * s);

  drawRoundedRect(ctx, 586 * s, tabY, 64 * s, tabH, 14 * s);
  ctx.fillStyle = '#222229';
  ctx.fill();

  ctx.font = `600 ${34 * s}px ${FONT_SANS}`;
  ctx.fillStyle = WHITE;
  ctx.textAlign = 'center';
  ctx.fillText('+', 618 * s, tabY + tabH / 2 + 1 * s);
  ctx.textAlign = 'left';

  drawRoundedRect(ctx, width - 350 * s, 28 * s, 304 * s, 48 * s, 24 * s);
  ctx.fillStyle = '#142922';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(width - 318 * s, 52 * s, 7 * s, 0, Math.PI * 2);
  ctx.fillStyle = EMERALD;
  ctx.fill();
  ctx.font = `600 ${22 * s}px ${FONT_MONO}`;
  ctx.fillStyle = EMERALD;
  ctx.fillText('proot · arm64', width - 296 * s, 53 * s);

  const fontSize = 36 * s;
  const lineHeight = 68 * s;
  const startX = 64 * s;
  let currentY = tabBarHeight + 84 * s;

  ctx.textBaseline = 'alphabetic';

  const promptSpans: StyledSpan[] = [
    { text: 'dev@proot', color: SIGNAL_RED, bold: true },
    { text: ':', color: TEXT_MUTED },
    { text: '~', color: '#60A5FA', bold: true },
    { text: '$ ', color: WHITE },
  ];

  const cmd1 = 'apt install git build-essential';
  const cmd1Chars = Math.min(cmd1.length, Math.floor(clamp01(t / 0.85) * cmd1.length));
  const cmd1EndX = drawSpans(
    ctx,
    [...promptSpans, { text: cmd1.slice(0, cmd1Chars), color: '#F4F4F5' }],
    startX,
    currentY,
    fontSize,
    FONT_MONO,
  );

  let activeCursorX = cmd1EndX;
  let activeCursorY = currentY;

  if (t >= 1.0) {
    currentY += lineHeight;
    drawSpans(
      ctx,
      [
        { text: 'Reading package lists... ', color: '#A1A1AA' },
        { text: 'Done', color: EMERALD, bold: true },
      ],
      startX,
      currentY,
      fontSize,
      FONT_MONO,
    );
  }

  if (t >= 1.3) {
    currentY += lineHeight;
    drawSpans(
      ctx,
      [
        { text: 'Setting up ', color: '#A1A1AA' },
        { text: 'git (1:2.43.0)', color: '#E4E4E7', bold: true },
        { text: ' ...', color: '#A1A1AA' },
      ],
      startX,
      currentY,
      fontSize,
      FONT_MONO,
    );
  }

  if (t >= 1.6) {
    currentY += lineHeight * 1.2;
    const cmd2 = 'code-server --bind 0.0.0.0';
    const cmd2Progress = clamp01((t - 1.65) / 0.8);
    const cmd2Chars = Math.min(cmd2.length, Math.floor(cmd2Progress * cmd2.length));
    activeCursorX = drawSpans(
      ctx,
      [...promptSpans, { text: cmd2.slice(0, cmd2Chars), color: '#F4F4F5' }],
      startX,
      currentY,
      fontSize,
      FONT_MONO,
    );
    activeCursorY = currentY;
  }

  if (t >= 2.65) {
    currentY += lineHeight;
    drawSpans(
      ctx,
      [
        { text: '[info] ', color: '#38BDF8', bold: true },
        { text: 'HTTP server listening on ', color: '#D4D4D8' },
        { text: ':8080', color: SIGNAL_RED, bold: true },
      ],
      startX,
      currentY,
      fontSize,
      FONT_MONO,
    );
  }

  if (t >= 2.9) {
    currentY += lineHeight * 1.2;
    activeCursorX = drawSpans(
      ctx,
      promptSpans,
      startX,
      currentY,
      fontSize,
      FONT_MONO,
    );
    activeCursorY = currentY;
  }

  if (cursorVisible) {
    ctx.fillStyle = SIGNAL_RED;
    ctx.fillRect(
      activeCursorX + 4 * s,
      activeCursorY - fontSize * 0.82,
      19 * s,
      fontSize * 1.02,
    );
  }
};

export const drawVSCodeEditor = (
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  frame: number,
  fps: number,
): void => {
  const s = Math.min(width / 2048, height / 1024);
  const safeFps = Math.max(1, fps);
  const t = Math.max(0, frame) / safeFps;
  const cursorVisible = Math.floor(Math.max(0, frame) / 12) % 2 === 0;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = SURFACE_PANEL;
  ctx.fillRect(0, 0, width, height);

  const activityW = 88 * s;
  const sidebarW = 376 * s;
  const statusH = 54 * s;
  const tabBarH = 74 * s;
  const breadcrumbH = 46 * s;
  const terminalH = 236 * s;
  const editorX = activityW + sidebarW;
  const editorW = width - editorX;
  const terminalY = height - statusH - terminalH;

  ctx.fillStyle = SURFACE_DARK;
  ctx.fillRect(0, 0, activityW + sidebarW, height - statusH);

  ctx.fillStyle = '#27272E';
  ctx.fillRect(activityW - 2 * s, 0, 2 * s, height - statusH);
  ctx.fillRect(editorX - 2 * s, 0, 2 * s, height - statusH);

  ctx.fillStyle = SIGNAL_RED;
  ctx.fillRect(0, 24 * s, 5 * s, 56 * s);

  ctx.strokeStyle = WHITE;
  ctx.lineWidth = 3 * s;
  ctx.strokeRect(27 * s, 32 * s, 26 * s, 32 * s);
  ctx.strokeRect(35 * s, 40 * s, 26 * s, 32 * s);

  const iconYs = [132 * s, 212 * s, 292 * s, 372 * s];
  ctx.strokeStyle = TEXT_MUTED;
  ctx.lineWidth = 2.8 * s;

  ctx.beginPath();
  ctx.arc(41 * s, iconYs[0], 13 * s, 0, Math.PI * 2);
  ctx.moveTo(51 * s, iconYs[0] + 10 * s);
  ctx.lineTo(60 * s, iconYs[0] + 19 * s);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(34 * s, iconYs[1] - 10 * s, 5 * s, 0, Math.PI * 2);
  ctx.arc(34 * s, iconYs[1] + 12 * s, 5 * s, 0, Math.PI * 2);
  ctx.arc(54 * s, iconYs[1] + 2 * s, 5 * s, 0, Math.PI * 2);
  ctx.moveTo(34 * s, iconYs[1] - 5 * s);
  ctx.lineTo(34 * s, iconYs[1] + 7 * s);
  ctx.moveTo(39 * s, iconYs[1] - 8 * s);
  ctx.lineTo(50 * s, iconYs[1] - 1 * s);
  ctx.stroke();

  ctx.strokeRect(28 * s, iconYs[2] - 14 * s, 14 * s, 14 * s);
  ctx.strokeRect(46 * s, iconYs[2] - 14 * s, 14 * s, 14 * s);
  ctx.strokeRect(28 * s, iconYs[2] + 4 * s, 14 * s, 14 * s);

  ctx.strokeRect(28 * s, iconYs[3] - 13 * s, 32 * s, 26 * s);
  ctx.beginPath();
  ctx.moveTo(35 * s, iconYs[3] - 5 * s);
  ctx.lineTo(42 * s, iconYs[3]);
  ctx.lineTo(35 * s, iconYs[3] + 5 * s);
  ctx.stroke();

  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.font = `600 ${20 * s}px ${FONT_SANS}`;
  ctx.fillStyle = TEXT_MUTED;
  ctx.fillText('EXPLORER', activityW + 28 * s, 42 * s);

  ctx.font = `700 ${23 * s}px ${FONT_SANS}`;
  ctx.fillStyle = WHITE;
  ctx.fillText('▾  PROOTCODE', activityW + 24 * s, 102 * s);

  ctx.font = `500 ${23 * s}px ${FONT_SANS}`;
  ctx.fillStyle = '#D4D4D8';
  ctx.fillText('▾  src', activityW + 52 * s, 152 * s);

  const files = [
    { name: 'runtime.kt', badge: 'KT', badgeColor: SIGNAL_RED, active: true },
    { name: 'server.ts', badge: 'TS', badgeColor: '#38BDF8', active: false },
    { name: 'proot.sh', badge: 'SH', badgeColor: EMERALD, active: false },
  ];

  files.forEach((file, index) => {
    const rowY = (182 + index * 54) * s;
    if (file.active) {
      ctx.fillStyle = SURFACE_ELEVATED;
      ctx.fillRect(activityW + 2 * s, rowY, sidebarW - 4 * s, 48 * s);
      ctx.fillStyle = SIGNAL_RED;
      ctx.fillRect(activityW + 2 * s, rowY, 4 * s, 48 * s);
    }
    ctx.font = `700 ${17 * s}px ${FONT_MONO}`;
    ctx.fillStyle = file.badgeColor;
    ctx.fillText(file.badge, activityW + 78 * s, rowY + 25 * s);

    ctx.font = `${file.active ? '600' : '500'} ${23 * s}px ${FONT_MONO}`;
    ctx.fillStyle = file.active ? WHITE : '#A1A1AA';
    ctx.fillText(file.name, activityW + 122 * s, rowY + 25 * s);
  });

  ctx.fillStyle = SURFACE_DARK;
  ctx.fillRect(editorX, 0, editorW, tabBarH);
  ctx.fillStyle = '#27272E';
  ctx.fillRect(editorX, tabBarH - 2 * s, editorW, 2 * s);

  const tabs = [
    { name: 'runtime.kt', width: 230 * s, active: true },
    { name: 'server.ts', width: 210 * s, active: false },
    { name: 'proot.sh', width: 200 * s, active: false },
  ];

  let tabCursorX = editorX;
  for (const tab of tabs) {
    if (tab.active) {
      ctx.fillStyle = SURFACE_PANEL;
      ctx.fillRect(tabCursorX, 0, tab.width, tabBarH);
      ctx.fillStyle = SIGNAL_RED;
      ctx.fillRect(tabCursorX, 0, tab.width, 4 * s);
    }
    ctx.fillStyle = '#27272E';
    ctx.fillRect(tabCursorX + tab.width - 1 * s, 0, 1 * s, tabBarH);
    ctx.font = `${tab.active ? '600' : '500'} ${22 * s}px ${FONT_MONO}`;
    ctx.fillStyle = tab.active ? WHITE : TEXT_MUTED;
    ctx.fillText(tab.name, tabCursorX + 28 * s, tabBarH / 2 + 1 * s);
    tabCursorX += tab.width;
  }

  ctx.fillStyle = SURFACE_PANEL;
  ctx.fillRect(editorX, tabBarH, editorW, breadcrumbH);
  ctx.font = `500 ${20 * s}px ${FONT_MONO}`;
  ctx.fillStyle = TEXT_MUTED;
  ctx.fillText('PROOTCODE  ›  src  ›  runtime.kt', editorX + 34 * s, tabBarH + breadcrumbH / 2);

  const codeLines: StyledSpan[][] = [
    [
      { text: 'package ', color: SIGNAL_RED },
      { text: 'dev.prootcode.runtime', color: '#E4E4E7' },
    ],
    [],
    [
      { text: 'class ', color: SIGNAL_RED },
      { text: 'ProotSession', color: '#FBBF24', bold: true },
      { text: '(', color: '#A1A1AA' },
      { text: 'val ', color: '#C084FC' },
      { text: 'distro: ', color: '#E4E4E7' },
      { text: 'String', color: '#38BDF8' },
      { text: ' = ', color: '#A1A1AA' },
      { text: '"ubuntu"', color: EMERALD },
      { text: ') {', color: '#A1A1AA' },
    ],
    [
      { text: '    fun ', color: SIGNAL_RED },
      { text: 'launchCodeServer', color: '#60A5FA', bold: true },
      { text: '(port: ', color: '#E4E4E7' },
      { text: 'Int', color: '#38BDF8' },
      { text: ' = ', color: '#A1A1AA' },
      { text: '8080', color: '#FB923C' },
      { text: '): ', color: '#A1A1AA' },
      { text: 'Process', color: '#FBBF24' },
      { text: ' {', color: '#A1A1AA' },
    ],
    [
      { text: '        val ', color: '#C084FC' },
      { text: 'cmd = ', color: '#E4E4E7' },
      { text: 'listOf', color: '#60A5FA' },
      { text: '(', color: '#A1A1AA' },
    ],
    [
      { text: '            ', color: '#E4E4E7' },
      { text: '"proot"', color: EMERALD },
      { text: ', ', color: '#A1A1AA' },
      { text: '"-S"', color: EMERALD },
      { text: ', ', color: '#A1A1AA' },
      { text: '"/data/rootfs/$distro"', color: EMERALD },
      { text: ',', color: '#A1A1AA' },
    ],
    [
      { text: '            ', color: '#E4E4E7' },
      { text: '"code-server"', color: EMERALD },
      { text: ', ', color: '#A1A1AA' },
      { text: '"--bind"', color: EMERALD },
      { text: ', ', color: '#A1A1AA' },
      { text: '"0.0.0.0:$port"', color: EMERALD },
    ],
    [{ text: '        )', color: '#A1A1AA' }],
    [
      { text: '        return ', color: SIGNAL_RED },
      { text: 'ProcessBuilder', color: '#FBBF24' },
      { text: '(cmd).', color: '#A1A1AA' },
      { text: 'start', color: '#60A5FA' },
      { text: '()', color: '#A1A1AA' },
    ],
    [{ text: '    }', color: '#A1A1AA' }],
    [{ text: '}', color: '#A1A1AA' }],
  ];

  const codeTop = tabBarH + breadcrumbH + 22 * s;
  const codeLineH = 44 * s;
  const codeFontSize = 25 * s;
  const gutterX = editorX + 54 * s;
  const codeX = editorX + 106 * s;

  const activeLineIndex = 8;
  const typedTailProgress = clamp01(t / 1.4);
  const line9FullLength = codeLines[activeLineIndex].reduce(
    (acc, sp) => acc + sp.text.length,
    0,
  );
  const line9VisibleChars = Math.max(
    18,
    Math.floor(18 + (line9FullLength - 18) * typedTailProgress),
  );

  let caretX = codeX;
  let caretY = codeTop + activeLineIndex * codeLineH;

  ctx.textBaseline = 'alphabetic';

  codeLines.forEach((lineSpans, idx) => {
    const y = codeTop + idx * codeLineH;
    if (idx === activeLineIndex) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.045)';
      ctx.fillRect(editorX, y - codeFontSize * 0.9, editorW, codeLineH);
    }

    ctx.font = `500 ${21 * s}px ${FONT_MONO}`;
    ctx.fillStyle = idx === activeLineIndex ? WHITE : '#55555C';
    ctx.textAlign = 'right';
    ctx.fillText(String(idx + 1), gutterX, y);
    ctx.textAlign = 'left';

    const maxChars = idx === activeLineIndex ? line9VisibleChars : undefined;
    const endX = drawSpans(ctx, lineSpans, codeX, y, codeFontSize, FONT_MONO, maxChars);
    if (idx === activeLineIndex) {
      caretX = endX;
      caretY = y;
    }
  });

  if (cursorVisible) {
    ctx.fillStyle = SIGNAL_RED;
    ctx.fillRect(caretX + 2 * s, caretY - codeFontSize * 0.85, 4 * s, codeFontSize * 1.1);
  }

  ctx.fillStyle = SURFACE_DARK;
  ctx.fillRect(editorX, terminalY, editorW, terminalH);
  ctx.fillStyle = '#27272E';
  ctx.fillRect(editorX, terminalY, editorW, 2 * s);

  const panelTabs = ['PROBLEMS', 'OUTPUT', 'TERMINAL', 'PORTS'];
  let panelTabX = editorX + 34 * s;
  ctx.textBaseline = 'middle';
  panelTabs.forEach((label) => {
    const isTerminal = label === 'TERMINAL';
    ctx.font = `${isTerminal ? '700' : '500'} ${19 * s}px ${FONT_SANS}`;
    ctx.fillStyle = isTerminal ? WHITE : TEXT_MUTED;
    ctx.fillText(label, panelTabX, terminalY + 34 * s);
    const labelW = ctx.measureText(label).width;
    if (isTerminal) {
      ctx.fillStyle = SIGNAL_RED;
      ctx.fillRect(panelTabX, terminalY + 54 * s, labelW, 3 * s);
    }
    panelTabX += labelW + 40 * s;
  });

  ctx.textBaseline = 'alphabetic';
  drawSpans(
    ctx,
    [
      { text: 'dev@proot', color: SIGNAL_RED, bold: true },
      { text: ':', color: TEXT_MUTED },
      { text: '~/prootcode', color: '#60A5FA' },
      { text: '$ code-server --bind 0.0.0.0:8080', color: '#E4E4E7' },
    ],
    editorX + 34 * s,
    terminalY + 112 * s,
    24 * s,
    FONT_MONO,
  );

  drawSpans(
    ctx,
    [
      { text: '[info] ', color: EMERALD, bold: true },
      { text: 'code-server ready on ', color: '#D4D4D8' },
      { text: ':8080', color: WHITE, bold: true },
    ],
    editorX + 34 * s,
    terminalY + 158 * s,
    24 * s,
    FONT_MONO,
  );

  drawSpans(
    ctx,
    [
      { text: '[info] ', color: '#38BDF8', bold: true },
      { text: 'Web IDE listening · proot ubuntu-24.04', color: TEXT_MUTED },
    ],
    editorX + 34 * s,
    terminalY + 202 * s,
    22 * s,
    FONT_MONO,
  );

  const statusY = height - statusH;
  ctx.fillStyle = SURFACE_ELEVATED;
  ctx.fillRect(0, statusY, width, statusH);
  ctx.fillStyle = '#27272E';
  ctx.fillRect(0, statusY, width, 2 * s);

  const badgeW = 294 * s;
  ctx.fillStyle = SIGNAL_RED;
  ctx.fillRect(0, statusY, badgeW, statusH);

  ctx.textBaseline = 'middle';
  ctx.font = `700 ${21 * s}px ${FONT_MONO}`;
  ctx.fillStyle = WHITE;
  ctx.fillText('⑂ proot: ubuntu', 56 * s, statusY + statusH / 2 + 1 * s);

  ctx.font = `500 ${20 * s}px ${FONT_MONO}`;
  ctx.fillStyle = '#D4D4D8';
  ctx.fillText('main   0 errors   0 warnings', badgeW + 28 * s, statusY + statusH / 2 + 1 * s);

  ctx.textAlign = 'right';
  ctx.fillStyle = TEXT_MUTED;
  ctx.fillText('Ln 9, Col 44    Spaces: 4    UTF-8    Kotlin', width - 58 * s, statusY + statusH / 2 + 1 * s);
  ctx.textAlign = 'left';
};

export const renderPhoneScreenTexture = (
  canvas: HTMLCanvasElement,
  mode: ScreenMode,
  localFrame: number,
  fps: number,
): void => {
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return;
  }

  if (mode === 'splash') {
    const progress = clamp01(localFrame / Math.max(1, fps * 0.9));
    drawProotCodeSplash(ctx, canvas.width, canvas.height, progress);
    return;
  }

  if (mode === 'terminal') {
    drawUbuntuTerminal(ctx, canvas.width, canvas.height, localFrame, fps);
    return;
  }

  drawVSCodeEditor(ctx, canvas.width, canvas.height, localFrame, fps);
};
