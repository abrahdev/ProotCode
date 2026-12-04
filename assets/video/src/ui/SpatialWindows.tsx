import React from 'react';
import { ProotCodeLogo } from './ProotCodeLogo';
import {
  BORDER_LIGHT,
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
  TEXT_SECONDARY,
  WHITE,
} from './theme';

export interface SpatialWindowProps {
  frame?: number;
  fps?: number;
  width?: number;
  height?: number;
  style?: React.CSSProperties;
}

const windowShellStyle = (
  width: number,
  background: string,
  borderColor: string,
  extra?: React.CSSProperties,
): React.CSSProperties => ({
  width,
  background,
  borderRadius: 24,
  border: `1px solid ${borderColor}`,
  boxShadow:
    '0 32px 72px rgba(17, 17, 20, 0.14), 0 8px 24px rgba(17, 17, 20, 0.06)',
  overflow: 'hidden',
  fontFamily: FONT_SANS,
  boxSizing: 'border-box',
  ...extra,
});

export const DashboardWindow: React.FC<SpatialWindowProps> = ({
  width = 560,
  height,
  style,
}) => {
  return (
    <div
      style={windowShellStyle(width, WHITE, BORDER_LIGHT, {
        height,
        padding: 24,
        display: 'flex',
        flexDirection: 'column',
        gap: 18,
        color: INK,
        ...style,
      })}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <ProotCodeLogo size={36} />
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span
              style={{
                fontFamily: FONT_DISPLAY,
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: -0.4,
                color: INK,
                lineHeight: 1.1,
              }}
            >
              ProotCode
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11,
                color: TEXT_MUTED,
                marginTop: 2,
              }}
            >
              2 environments · arm64
            </span>
          </div>
        </div>
        <div
          style={{
            padding: '6px 12px',
            borderRadius: 999,
            background: '#FAFAFA',
            border: `1px solid ${BORDER_LIGHT}`,
            fontFamily: FONT_MONO,
            fontSize: 11,
            fontWeight: 600,
            color: TEXT_SECONDARY,
          }}
        >
          No Root
        </div>
      </div>

      <div
        style={{
          background: '#FAFAFB',
          borderRadius: 18,
          border: `1px solid ${BORDER_LIGHT}`,
          padding: 18,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 42,
                height: 42,
                borderRadius: 12,
                background: SIGNAL_RED,
                color: WHITE,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: FONT_MONO,
                fontSize: 15,
                fontWeight: 700,
              }}
            >
              UB
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
              <span style={{ fontSize: 16, fontWeight: 700, color: INK }}>
                Ubuntu 24.04
              </span>
              <span
                style={{
                  fontFamily: FONT_MONO,
                  fontSize: 11,
                  color: TEXT_MUTED,
                }}
              >
                noble · port :8080
              </span>
            </div>
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '5px 11px',
              borderRadius: 999,
              background: 'rgba(16, 185, 129, 0.12)',
              color: '#047857',
              fontFamily: FONT_MONO,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: '50%',
                background: EMERALD,
              }}
            />
            Running
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            gap: 10,
          }}
        >
          <div
            style={{
              flex: 1,
              background: WHITE,
              border: `1px solid ${BORDER_LIGHT}`,
              borderRadius: 12,
              padding: '10px 12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11,
                color: TEXT_MUTED,
              }}
            >
              CPU
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 700,
                color: INK,
              }}
            >
              14%
            </span>
          </div>
          <div
            style={{
              flex: 1,
              background: WHITE,
              border: `1px solid ${BORDER_LIGHT}`,
              borderRadius: 12,
              padding: '10px 12px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11,
                color: TEXT_MUTED,
              }}
            >
              RAM
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 13,
                fontWeight: 700,
                color: INK,
              }}
            >
              412 MB
            </span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10 }}>
          <div
            style={{
              flex: 1,
              height: 40,
              borderRadius: 12,
              background: INK,
              color: WHITE,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              fontWeight: 600,
              gap: 8,
            }}
          >
            <span style={{ fontFamily: FONT_MONO, color: SIGNAL_RED }}>&gt;_</span>
            Terminal
          </div>
          <div
            style={{
              flex: 1,
              height: 40,
              borderRadius: 12,
              background: SIGNAL_RED,
              color: WHITE,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 13,
              fontWeight: 600,
              gap: 8,
            }}
          >
            <span style={{ fontFamily: FONT_MONO }}>/</span>
            Code Server
          </div>
        </div>
      </div>

      <div
        style={{
          background: WHITE,
          borderRadius: 18,
          border: `1px solid ${BORDER_LIGHT}`,
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div
            style={{
              width: 40,
              height: 40,
              borderRadius: 12,
              background: '#F4F4F5',
              border: `1px solid ${BORDER_LIGHT}`,
              color: INK,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_MONO,
              fontSize: 14,
              fontWeight: 700,
            }}
          >
            DB
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
            <span style={{ fontSize: 15, fontWeight: 700, color: INK }}>
              Debian 12
            </span>
            <span
              style={{
                fontFamily: FONT_MONO,
                fontSize: 11,
                color: TEXT_MUTED,
              }}
            >
              bookworm · aarch64
            </span>
          </div>
        </div>
        <div
          style={{
            padding: '5px 12px',
            borderRadius: 999,
            background: '#F4F4F5',
            color: TEXT_SECONDARY,
            fontFamily: FONT_MONO,
            fontSize: 12,
            fontWeight: 600,
          }}
        >
          Ready
        </div>
      </div>
    </div>
  );
};

export const TerminalWindow: React.FC<SpatialWindowProps> = ({
  frame = 120,
  fps = 30,
  width = 620,
  height,
  style,
}) => {
  const safeFps = Math.max(1, fps);
  const t = Math.max(0, frame) / safeFps;
  const cursorVisible = Math.floor(Math.max(0, frame) / 12) % 2 === 0;

  const cmd1 = 'apt install git build-essential';
  const cmd1Chars = Math.min(cmd1.length, Math.floor(Math.min(1, t / 0.85) * cmd1.length));
  const cmd2 = 'code-server --bind 0.0.0.0';
  const cmd2Progress = Math.max(0, Math.min(1, (t - 1.6) / 0.75));
  const cmd2Chars = Math.min(cmd2.length, Math.floor(cmd2Progress * cmd2.length));

  return (
    <div
      style={windowShellStyle(width, SURFACE_DARK, BORDER_LIGHT, {
        height,
        display: 'flex',
        flexDirection: 'column',
        color: WHITE,
        fontFamily: FONT_MONO,
        ...style,
      })}
    >
      <div
        style={{
          height: 48,
          background: SURFACE_PANEL,
          borderBottom: '1px solid #27272E',
          padding: '0 16px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <ProotCodeLogo size={22} />
          <div
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              background: SIGNAL_RED,
              color: WHITE,
              fontSize: 12,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 6,
            }}
          >
            <span
              style={{
                width: 6,
                height: 6,
                borderRadius: '50%',
                background: WHITE,
              }}
            />
            ubuntu
          </div>
          <div
            style={{
              padding: '5px 12px',
              borderRadius: 8,
              background: '#222229',
              color: TEXT_MUTED,
              fontSize: 12,
            }}
          >
            debian
          </div>
          <div
            style={{
              width: 26,
              height: 26,
              borderRadius: 8,
              background: '#222229',
              color: WHITE,
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: FONT_SANS,
            }}
          >
            +
          </div>
        </div>
        <span style={{ fontSize: 11, color: EMERALD, fontWeight: 600 }}>
          ● proot
        </span>
      </div>

      <div
        style={{
          padding: '20px 22px',
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
          fontSize: 13.5,
          lineHeight: 1.5,
          minHeight: 210,
        }}
      >
        <div>
          <span style={{ color: SIGNAL_RED, fontWeight: 700 }}>dev@proot</span>
          <span style={{ color: TEXT_MUTED }}>:</span>
          <span style={{ color: '#60A5FA', fontWeight: 700 }}>~</span>
          <span style={{ color: WHITE }}>$ {cmd1.slice(0, cmd1Chars)}</span>
        </div>

        {t >= 1.0 && (
          <div style={{ color: '#A1A1AA' }}>
            Reading package lists...{' '}
            <span style={{ color: EMERALD, fontWeight: 700 }}>Done</span>
          </div>
        )}

        {t >= 1.3 && (
          <div style={{ color: '#A1A1AA' }}>
            Setting up <span style={{ color: '#E4E4E7', fontWeight: 600 }}>git (1:2.43.0)</span> ...
          </div>
        )}

        {t >= 1.6 && (
          <div style={{ marginTop: 4 }}>
            <span style={{ color: SIGNAL_RED, fontWeight: 700 }}>dev@proot</span>
            <span style={{ color: TEXT_MUTED }}>:</span>
            <span style={{ color: '#60A5FA', fontWeight: 700 }}>~</span>
            <span style={{ color: WHITE }}>$ {cmd2.slice(0, cmd2Chars)}</span>
          </div>
        )}

        {t >= 2.5 && (
          <div>
            <span style={{ color: '#38BDF8', fontWeight: 700 }}>[info]</span>{' '}
            <span style={{ color: '#D4D4D8' }}>HTTP server listening on </span>
            <span style={{ color: SIGNAL_RED, fontWeight: 700 }}>:8080</span>
          </div>
        )}

        {t >= 2.75 && (
          <div style={{ marginTop: 4, display: 'flex', alignItems: 'center' }}>
            <span style={{ color: SIGNAL_RED, fontWeight: 700 }}>dev@proot</span>
            <span style={{ color: TEXT_MUTED }}>:</span>
            <span style={{ color: '#60A5FA', fontWeight: 700 }}>~</span>
            <span style={{ color: WHITE }}>$&nbsp;</span>
            <span
              style={{
                display: 'inline-block',
                width: 8,
                height: 16,
                background: cursorVisible ? SIGNAL_RED : 'transparent',
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export const VSCodeWindow: React.FC<SpatialWindowProps> = ({
  frame = 120,
  width = 680,
  height,
  style,
}) => {
  const cursorVisible = Math.floor(Math.max(0, frame) / 12) % 2 === 0;

  return (
    <div
      style={windowShellStyle(width, SURFACE_PANEL, BORDER_LIGHT, {
        height,
        display: 'flex',
        flexDirection: 'column',
        color: WHITE,
        fontFamily: FONT_MONO,
        ...style,
      })}
    >
      <div style={{ display: 'flex', flex: 1, minHeight: 280 }}>
        <div
          style={{
            width: 42,
            background: SURFACE_DARK,
            borderRight: '1px solid #27272E',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 14,
            gap: 18,
          }}
        >
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'center',
              borderLeft: `2px solid ${SIGNAL_RED}`,
              color: WHITE,
              fontSize: 13,
              fontWeight: 700,
            }}
          >
            []
          </div>
          <span style={{ color: TEXT_MUTED, fontSize: 12 }}>?</span>
          <span style={{ color: TEXT_MUTED, fontSize: 12 }}>⑂</span>
          <span style={{ color: TEXT_MUTED, fontSize: 12 }}>&gt;_</span>
        </div>

        <div
          style={{
            width: 158,
            background: SURFACE_DARK,
            borderRight: '1px solid #27272E',
            padding: '12px 0',
            display: 'flex',
            flexDirection: 'column',
            gap: 6,
            fontSize: 11.5,
          }}
        >
          <div
            style={{
              padding: '0 14px 4px',
              fontFamily: FONT_SANS,
              fontSize: 10,
              fontWeight: 700,
              color: TEXT_MUTED,
              letterSpacing: 0.8,
            }}
          >
            EXPLORER
          </div>
          <div style={{ padding: '2px 12px', fontWeight: 700, color: WHITE }}>
            ▾ PROOTCODE
          </div>
          <div style={{ padding: '2px 22px', color: '#D4D4D8' }}>▾ src</div>
          <div
            style={{
              padding: '5px 28px',
              background: SURFACE_ELEVATED,
              borderLeft: `2px solid ${SIGNAL_RED}`,
              color: WHITE,
              display: 'flex',
              gap: 6,
            }}
          >
            <span style={{ color: SIGNAL_RED, fontWeight: 700 }}>KT</span>
            runtime.kt
          </div>
          <div style={{ padding: '4px 30px', color: '#A1A1AA', display: 'flex', gap: 6 }}>
            <span style={{ color: '#38BDF8', fontWeight: 700 }}>TS</span>
            server.ts
          </div>
          <div style={{ padding: '4px 30px', color: '#A1A1AA', display: 'flex', gap: 6 }}>
            <span style={{ color: EMERALD, fontWeight: 700 }}>SH</span>
            proot.sh
          </div>
        </div>

        <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <div
            style={{
              height: 36,
              background: SURFACE_DARK,
              borderBottom: '1px solid #27272E',
              display: 'flex',
              fontSize: 11.5,
            }}
          >
            <div
              style={{
                padding: '0 16px',
                background: SURFACE_PANEL,
                borderTop: `2px solid ${SIGNAL_RED}`,
                borderRight: '1px solid #27272E',
                display: 'flex',
                alignItems: 'center',
                color: WHITE,
                fontWeight: 600,
              }}
            >
              runtime.kt
            </div>
            <div
              style={{
                padding: '0 14px',
                borderRight: '1px solid #27272E',
                display: 'flex',
                alignItems: 'center',
                color: TEXT_MUTED,
              }}
            >
              server.ts
            </div>
            <div
              style={{
                padding: '0 14px',
                borderRight: '1px solid #27272E',
                display: 'flex',
                alignItems: 'center',
                color: TEXT_MUTED,
              }}
            >
              proot.sh
            </div>
          </div>

          <div
            style={{
              padding: '12px 16px',
              fontSize: 12,
              lineHeight: 1.65,
              flex: 1,
            }}
          >
            <div>
              <span style={{ color: '#55555C', marginRight: 14 }}>1</span>
              <span style={{ color: SIGNAL_RED }}>package</span>{' '}
              <span style={{ color: '#E4E4E7' }}>dev.prootcode.runtime</span>
            </div>
            <div>
              <span style={{ color: '#55555C', marginRight: 14 }}>2</span>
              <span style={{ color: SIGNAL_RED }}>class</span>{' '}
              <span style={{ color: '#FBBF24', fontWeight: 700 }}>ProotSession</span>
              <span style={{ color: '#A1A1AA' }}>(</span>
              <span style={{ color: '#C084FC' }}>val</span>{' '}
              <span style={{ color: '#E4E4E7' }}>distro = </span>
              <span style={{ color: EMERALD }}>&quot;ubuntu&quot;</span>
              <span style={{ color: '#A1A1AA' }}>) {'{'}</span>
            </div>
            <div>
              <span style={{ color: '#55555C', marginRight: 14 }}>3</span>
              <span style={{ color: SIGNAL_RED }}>&nbsp;&nbsp;fun</span>{' '}
              <span style={{ color: '#60A5FA', fontWeight: 700 }}>launchCodeServer</span>
              <span style={{ color: '#A1A1AA' }}>(port: </span>
              <span style={{ color: '#38BDF8' }}>Int</span>
              <span style={{ color: '#A1A1AA' }}> = </span>
              <span style={{ color: '#FB923C' }}>8080</span>
              <span style={{ color: '#A1A1AA' }}>) {'{'}</span>
            </div>
            <div
              style={{
                background: 'rgba(255, 255, 255, 0.045)',
                margin: '0 -16px',
                padding: '0 16px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              <span style={{ color: WHITE, marginRight: 14 }}>4</span>
              <span style={{ color: SIGNAL_RED }}>&nbsp;&nbsp;&nbsp;&nbsp;return</span>{' '}
              <span style={{ color: '#FBBF24' }}>ProcessBuilder</span>
              <span style={{ color: '#A1A1AA' }}>(cmd).</span>
              <span style={{ color: '#60A5FA' }}>start</span>
              <span style={{ color: '#A1A1AA' }}>()</span>
              <span
                style={{
                  display: 'inline-block',
                  width: 2,
                  height: 15,
                  marginLeft: 2,
                  background: cursorVisible ? SIGNAL_RED : 'transparent',
                }}
              />
            </div>
            <div>
              <span style={{ color: '#55555C', marginRight: 14 }}>5</span>
              <span style={{ color: '#A1A1AA' }}>&nbsp;&nbsp;{'}'}</span>
            </div>
            <div>
              <span style={{ color: '#55555C', marginRight: 14 }}>6</span>
              <span style={{ color: '#A1A1AA' }}>{'}'}</span>
            </div>
          </div>

          <div
            style={{
              background: SURFACE_DARK,
              borderTop: '1px solid #27272E',
              padding: '10px 16px 14px',
              display: 'flex',
              flexDirection: 'column',
              gap: 6,
            }}
          >
            <div
              style={{
                display: 'flex',
                gap: 16,
                fontFamily: FONT_SANS,
                fontSize: 10,
                fontWeight: 700,
                color: TEXT_MUTED,
              }}
            >
              <span>PROBLEMS</span>
              <span
                style={{
                  color: WHITE,
                  borderBottom: `2px solid ${SIGNAL_RED}`,
                  paddingBottom: 3,
                }}
              >
                TERMINAL
              </span>
              <span>PORTS</span>
            </div>
            <div style={{ fontSize: 11.5, marginTop: 2 }}>
              <span style={{ color: EMERALD, fontWeight: 700 }}>[info]</span>{' '}
              <span style={{ color: '#D4D4D8' }}>code-server ready on </span>
              <span style={{ color: WHITE, fontWeight: 700 }}>:8080</span>
            </div>
          </div>
        </div>
      </div>

      <div
        style={{
          height: 28,
          background: SURFACE_ELEVATED,
          borderTop: '1px solid #27272E',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: 11,
          paddingRight: 14,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: '100%' }}>
          <div
            style={{
              height: '100%',
              padding: '0 12px',
              background: SIGNAL_RED,
              color: WHITE,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
            }}
          >
            ⑂ proot: ubuntu
          </div>
          <span style={{ color: '#D4D4D8' }}>main</span>
        </div>
        <span style={{ color: TEXT_MUTED }}>Ln 4, Col 34 · Kotlin</span>
      </div>
    </div>
  );
};
