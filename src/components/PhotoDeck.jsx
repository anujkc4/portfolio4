import React, { useCallback, useEffect, useRef, useState } from "react";

// Keep index inside the range of available photos
function wrap(index, total) {
  return total ? ((index % total) + total) % total : 0;
}

// Give each card a stable rotation
function tiltFor(index, max) {
  const value = (((index + 1) * 2654435761) >>> 0) / 4294967296;
  return (value * 2 - 1) * max;
}

function PhotoDeck({
  photos = [],
  cardWidth = "min(72vw, 320px)",
  aspect = "3 / 4",
  scatter = 4,
  autoplay = 1500,
  className = "",
  style = {},
}) {
  const total = photos.length;

  const [top, setTop] = useState(0);
  const topRef = useRef(0);
  topRef.current = top;
  const rootRef = useRef(null);
  const deckRef = useRef(null);
  const busy = useRef(false);
  const [over, setOver] = useState(null);

  const reduceMotion = useRef(
    typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  ).current;

  // Move the current front card out and put it at the back
  const throwTop = useCallback(() => {
    if (busy.current || total < 2) return;

    busy.current = true;

    setOver({
      index: topRef.current,
      x: 60,
      y: 0,
      rotation: 3,
      mode: "fly",
    });

    window.setTimeout(
      () => {
        setOver(null);
        setTop((previous) => wrap(previous + 1, total));
        busy.current = false;
      },
      reduceMotion ? 200 : 450,
    );
  }, [total, reduceMotion]);

  // Automatically change photos
  useEffect(() => {
    if (!autoplay || total < 2) return;

    let visible = true;

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });

    if (rootRef.current) {
      observer.observe(rootRef.current);
    }

    const interval = window.setInterval(() => {
      if (!visible || document.hidden) return;

      throwTop();
    }, autoplay);

    return () => {
      window.clearInterval(interval);
      observer.disconnect();
    };
  }, [autoplay, total, throwTop]);

  if (!total) return null;

  return (
    <div
      ref={rootRef}
      className={`cd-root ${className}`}
      style={{
        "--cd-width": cardWidth,
        "--cd-aspect": aspect,
        ...style,
      }}
      role="region"
      aria-label="Automatic photo deck"
    >
      {" "}
      <div className="cd-glow-base"></div>
      <div ref={deckRef} className="cd-deck">
        {photos.map((photo, index) => {
          const src =
            typeof photo === "string" ? photo : photo.src || photo.image || "";

          const depth = wrap(index - top, total);
          const distance = Math.min(depth, 3);

          const positions = [
            { x: 0, y: 0, rotation: 0, scale: 1 },
            { x: -12, y: -8, rotation: -7, scale: 0.98 },
            { x: 12, y: -14, rotation: 5, scale: 0.96 },
            { x: -7, y: -20, rotation: -3, scale: 0.94 },
          ];

          const position = positions[Math.min(depth, positions.length - 1)];

          const x = position.x;
          const y = position.y;
          const scale = position.scale;

          const rotation = reduceMotion ? 0 : position.rotation;

          const opacity = depth > 3 ? 0 : 1;
          const shade = 1 - distance * 0.07;

          const active = over?.index === index ? over : null;
          const isTop = depth === 0;

          const transform = active
            ? `translate(${active.x}px, ${active.y}px) rotate(${active.rotation}deg)`
            : `translateY(${y}px) scale(${scale}) rotate(${rotation}deg)`;

          return (
            <div
              key={src + index}
              className="cd-card"
              data-top={isTop ? "1" : "0"}
              data-fly={active?.mode === "fly" ? "1" : "0"}
              style={{
                transform,
                zIndex: active ? total + 1 : total - depth,
                opacity: active ? 1 : opacity,
                filter: active || isTop ? "none" : `brightness(${shade})`,
              }}
            >
              {src && (
                <img
                  src={src}
                  alt={typeof photo === "object" ? photo.alt || "" : ""}
                  draggable={false}
                />
              )}
            </div>
          );
        })}
      </div>
      <style>{`
        .cd-root {
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: visible;
          padding: 12px;
          box-sizing: border-box;
        }

        .cd-deck {
          position: relative;
          width: var(--cd-width);
          max-width: 100%;
          aspect-ratio: var(--cd-aspect);
          touch-action: pan-y;
          overflow: visible;
        }

        .cd-card {
          position: absolute;
          inset: 0;
          z-index: 1;
          overflow: hidden;
          border-radius: 18px;
          border: 1px solid rgba(0, 210, 255, 0.65);
          background: #080d20;
          box-shadow:
            0 0 8px rgba(0, 210, 255, 0.2),
            0 0 22px rgba(0, 210, 255, 0.12),
            0 18px 40px rgba(0, 0, 0, 0.35);
          transition:
          transform 0.6s cubic-bezier(0.2, 0.8, 0.2, 1),
          opacity 0.4s ease,
          filter 0.4s ease;
          will-change: transform;
        }

        .cd-card[data-top="1"] {
          cursor: pointer;
        }

       

        .cd-card[data-fly="1"] {
          transition:
            transform 0.45s cubic-bezier(0.3, 0.5, 0.3, 1),
            opacity 0.45s ease;
        }

        .cd-card img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          pointer-events: none;
          user-select: none;
        }

        @media (prefers-reduced-motion: reduce) {
          .cd-card {
            transition: opacity 0.3s ease;
          }
        }

.cd-root .cd-card:last-child {
  border: 1px solid rgba(80, 180, 255, 0.65);

  box-shadow:
    0 0 8px rgba(0, 150, 255, 0.45),
    0 0 18px rgba(0, 140, 255, 0.4),
    0 0 30px rgba(0, 120, 255, 0.3),
    0 12px 35px rgba(0, 100, 255, 0.2);
}
    .cd-root {
  position: relative;
  isolation: isolate;
}

.cd-glow-base {
  position: absolute;
  width: calc(min(72vw, 320px) + 12px);
  aspect-ratio: 3 / 4;
  border-radius: 18px;

  border: 1px solid rgba(80, 180, 255, 0.5);

  /* Small glow on sides, maximum glow at bottom */
box-shadow:
  0 4px 8px rgba(50, 150, 230, 0.12),
  0 10px 15px rgba(50, 150, 230, 0.22),
  0 18px 28px rgba(50, 150, 230, 0.38),
  0 26px 38px rgba(50, 150, 230, 0.30);

  z-index: 0;
  pointer-events: none;
}
`}</style>
    </div>
  );
}

export default PhotoDeck;
