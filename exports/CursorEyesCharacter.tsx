import { useEffect, useRef, useState } from 'react';

interface CursorEyesCharacterProps {
  greeting?: string;
  maxOffset?: number;
  className?: string;
}

export function CursorEyesCharacter({
  greeting = 'Hello👋',
  maxOffset = 10,
  className = '',
}: CursorEyesCharacterProps) {
  const [hovered, setHovered] = useState(false);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const updateEye = (el: HTMLDivElement | null, clientX: number, clientY: number) => {
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = clientX - cx;
      const dy = clientY - cy;
      const dist = Math.min(maxOffset, Math.hypot(dx, dy));
      const angle = Math.atan2(dy, dx);
      el.style.transform = `translate(${Math.cos(angle) * dist}px, ${Math.sin(angle) * dist}px)`;
    };

    const onMove = (e: MouseEvent) => {
      updateEye(leftRef.current, e.clientX, e.clientY);
      updateEye(rightRef.current, e.clientX, e.clientY);
    };

    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [maxOffset]);

  const spring = 'cubic-bezier(0.34, 1.56, 0.64, 1)';

  return (
    <div
      className={className}
      role="button"
      tabIndex={0}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => setHovered((v) => !v)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          setHovered((v) => !v);
        }
      }}
      style={{
        cursor: 'pointer',
        userSelect: 'none',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        width: 'min-content',
        height: 'min-content',
        padding: '10px 11px',
        backgroundColor: '#ffffff',
        borderRadius: 33,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'min-content',
          height: hovered ? 66 : 57,
          padding: hovered ? '10px 38px' : '10px 20px 10px 24px',
          backgroundColor: 'rgba(13, 13, 13, 0.5)',
          borderRadius: 154,
          position: 'relative',
          overflow: 'hidden',
          transition: `height 0.7s ${spring}, padding 0.7s ${spring}`,
          boxShadow:
            '0.565274px 0.565274px 1.75872px -0.416667px rgba(0, 0, 0, 0.18), 1.44525px 1.44525px 4.49656px -0.833333px rgba(0, 0, 0, 0.18), 2.89741px 2.89741px 9.01462px -1.25px rgba(0, 0, 0, 0.18), 5.49248px 5.49248px 17.0886px -1.66667px rgba(0, 0, 0, 0.18), 10.9174px 10.9174px 33.967px -2.08333px rgba(0, 0, 0, 0.18), 24px 24px 74.6705px -2.5px rgba(0, 0, 0, 0.18), inset 0px -16px 48px 0px rgb(0, 0, 0)',
        }}
      >
        <div style={{ position: 'relative', width: 56, height: 36, flex: 'none' }}>
          {[leftRef, rightRef].map((ref, idx) => (
            <div
              key={idx}
              style={{
                position: 'absolute',
                top: 0,
                bottom: 0,
                ...(idx === 0 ? { left: 0 } : { right: 0 }),
                width: 24,
                height: 36,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  backgroundColor: 'rgb(255, 254, 253)',
                  borderRadius: 40,
                }}
              />
              <div
                ref={ref}
                style={{
                  position: 'absolute',
                  left: 0,
                  top: 0,
                  width: '100%',
                  height: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                  willChange: 'transform',
                }}
              >
                <div
                  style={{
                    position: 'relative',
                    width: 16,
                    height: 22,
                    borderRadius: '100%',
                    backgroundColor: 'rgb(12, 12, 12)',
                    flex: 'none',
                  }}
                >
                  <div
                    style={{
                      position: 'absolute',
                      width: 3,
                      height: 3,
                      borderRadius: '100%',
                      backgroundColor: 'rgb(255, 254, 253)',
                      bottom: 3,
                      left: 'calc(50% - 1.5px)',
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div
        style={{
          height: hovered ? 25 : 0,
          marginTop: hovered ? 24 : 0,
          opacity: hovered ? 1 : 0,
          transform: hovered ? 'translateY(0)' : 'translateY(20px)',
          overflow: 'hidden',
          whiteSpace: 'nowrap',
          transition: `height 0.7s ${spring}, margin-top 0.7s ${spring}, opacity 0.45s ease, transform 0.7s ${spring}`,
        }}
      >
        <h5
          style={{
            fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
            fontFeatureSettings: '"blwf" on, "cv09" on, "cv03" on, "cv04" on, "cv11" on',
            fontSize: 18,
            fontWeight: 700,
            letterSpacing: '-0.04em',
            lineHeight: '1.4em',
            color: '#000000',
            margin: 0,
          }}
        >
          {greeting}
        </h5>
      </div>
    </div>
  );
}
