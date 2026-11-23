// Aftertone v2.7.0 — True Zero-Blur Crystal Liquid Glass Engine
// Replaces liquid-glass-react with a custom SVG optical displacement & chromatic
// aberration pipeline:
// 1. Exact capsule/pill aspect-ratio displacement map generated on canvas.
// 2. Alpha channel isolates the edge mask so the center is 100% pristine SourceGraphic.
// 3. True RGB optical dispersion (R/G/B separate displacement scales + horizontal offsets).
// 4. Zero blur floor: backdrop-filter blur is strictly 0px when blurAmount === 0.
// 5. Native specular hairline top-edge highlight + bottom caustic bounce.
// 6. Interactive cursor-tracking caustic sheen + elastic tactile pull.

import React, {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from 'react';

/**
 * Generates an exact-fit capsule displacement map where:
 * - Center is flat: R=128, G=128, B=128, A=0 (unaltered background).
 * - Curved caps and bevel rim encode normal-vector refraction.
 * - Alpha channel encodes the edge mask for clean composite separation.
 */
function generateCapsuleDisplacementMap(width, height, cornerRadius) {
  const w = Math.max(20, Math.round(width));
  const h = Math.max(20, Math.round(height));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const imgData = ctx.createImageData(w, h);
  const data = imgData.data;

  const R = Math.min(cornerRadius, h / 2);
  const PI_HALF = Math.PI / 2;

  let idx = 0;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // Find distance to capsule boundary
      const xc = Math.max(R, Math.min(w - R, x));
      const yc = h / 2;
      const dx = x - xc;
      const dy = y - yc;
      const d = Math.sqrt(dx * dx + dy * dy);
      const distToEdge = R - d;

      // Bevel rim width: wider on the curved left/right caps, tighter on straight edges
      const isCap = x < R || x > w - R;
      const rimWidth = isCap
        ? Math.min(18, Math.max(10, R * 0.75))
        : Math.min(6, Math.max(3, h * 0.14));

      if (distToEdge > rimWidth) {
        // Flat center: zero displacement, zero edge mask
        data[idx] = 128;
        data[idx + 1] = 128;
        data[idx + 2] = 128;
        data[idx + 3] = 0; // Alpha = 0 (Center)
      } else {
        // Curved optical rim
        const normX = d > 0.0001 ? dx / d : 0;
        const normY = d > 0.0001 ? dy / d : 0;

        // Normalized distance into the rim: 0 at outer boundary, 1 at inner flat edge
        const t = Math.max(0, Math.min(1, distToEdge / rimWidth));
        // Sine profile emulates convex glass meniscus curvature
        const profile = Math.cos(t * PI_HALF);

        // Vector displacement inward towards center of curvature
        const dispX = -normX * profile;
        const dispY = -normY * profile;

        // Map [-1, 1] to byte [0, 255]
        data[idx] = Math.max(0, Math.min(255, Math.round(128 + 127 * dispX)));
        data[idx + 1] = Math.max(
          0,
          Math.min(255, Math.round(128 + 127 * dispY))
        );
        data[idx + 2] = Math.max(
          0,
          Math.min(255, Math.round(128 + 127 * dispY))
        );

        // Edge mask: smooth transition from 1 at edge to 0 at interior
        const maskAlpha = Math.min(1, Math.max(0, (1 - t) * 1.6));
        data[idx + 3] = Math.round(255 * maskAlpha);
      }
      idx += 4;
    }
  }

  ctx.putImageData(imgData, 0, 0);
  return canvas.toDataURL('image/png');
}

/**
 * Custom SVG Glass Filter with RGB chromatic dispersion & clean-center composite.
 */
function GlassFilter({
  id,
  displacementMapUrl,
  displacementScale = 140,
  aberrationIntensity = 7,
}) {
  const isFirefox =
    typeof navigator !== 'undefined' &&
    navigator.userAgent.toLowerCase().includes('firefox');

  if (isFirefox || !displacementMapUrl) return null;

  // Dispersion factor: red bends slightly less, blue bends more
  const dispScale = Number(displacementScale) || 140;
  const aber = Number(aberrationIntensity) || 7;
  const redScale = dispScale * (1 - aber * 0.025);
  const greenScale = dispScale;
  const blueScale = dispScale * (1 + aber * 0.035);
  const redOffset = Math.max(1, aber * 0.28);
  const blueOffset = -Math.max(1, aber * 0.28);

  return (
    <svg
      style={{
        position: 'absolute',
        width: 0,
        height: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <defs>
        <filter
          id={id}
          x="-25%"
          y="-25%"
          width="150%"
          height="150%"
          colorInterpolationFilters="sRGB"
        >
          {/* 1. Displacement map texture */}
          <feImage
            id="feimage"
            x="0"
            y="0"
            width="100%"
            height="100%"
            result="DISPLACEMENT_MAP"
            href={displacementMapUrl}
            preserveAspectRatio="none"
          />

          {/* 2. Edge mask extracted from displacement map's Alpha channel */}
          <feColorMatrix
            in="DISPLACEMENT_MAP"
            type="matrix"
            values="0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 1 0"
            result="EDGE_MASK"
          />

          {/* 3. Center pristine original: untouched SourceGraphic */}
          <feOffset in="SourceGraphic" dx="0" dy="0" result="CENTER_ORIGINAL" />

          {/* 4. Red Channel Refraction + Chromatic Offset */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="DISPLACEMENT_MAP"
            scale={redScale}
            xChannelSelector="R"
            yChannelSelector="B"
            result="RED_DISPLACED"
          />
          <feOffset
            in="RED_DISPLACED"
            dx={redOffset}
            dy="0"
            result="RED_OFFSET"
          />
          <feColorMatrix
            in="RED_OFFSET"
            type="matrix"
            values="1 0 0 0 0
                    0 0 0 0 0
                    0 0 0 0 0
                    0 0 0 1 0"
            result="RED_CHANNEL"
          />

          {/* 5. Green Channel Refraction */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="DISPLACEMENT_MAP"
            scale={greenScale}
            xChannelSelector="R"
            yChannelSelector="B"
            result="GREEN_DISPLACED"
          />
          <feColorMatrix
            in="GREEN_DISPLACED"
            type="matrix"
            values="0 0 0 0 0
                    0 1 0 0 0
                    0 0 0 0 0
                    0 0 0 1 0"
            result="GREEN_CHANNEL"
          />

          {/* 6. Blue Channel Refraction + Chromatic Offset */}
          <feDisplacementMap
            in="SourceGraphic"
            in2="DISPLACEMENT_MAP"
            scale={blueScale}
            xChannelSelector="R"
            yChannelSelector="B"
            result="BLUE_DISPLACED"
          />
          <feOffset
            in="BLUE_DISPLACED"
            dx={blueOffset}
            dy="0"
            result="BLUE_OFFSET"
          />
          <feColorMatrix
            in="BLUE_OFFSET"
            type="matrix"
            values="0 0 0 0 0
                    0 0 0 0 0
                    0 0 1 0 0
                    0 0 0 1 0"
            result="BLUE_CHANNEL"
          />

          {/* 7. Recombine R + G + B into chromatic rainbow spectrum */}
          <feBlend
            in="GREEN_CHANNEL"
            in2="BLUE_CHANNEL"
            mode="screen"
            result="GB_COMBINED"
          />
          <feBlend
            in="RED_CHANNEL"
            in2="GB_COMBINED"
            mode="screen"
            result="RGB_COMBINED"
          />

          {/* 8. Saturation boost on displaced edges for vivid optical prism look */}
          <feColorMatrix
            in="RGB_COMBINED"
            type="saturate"
            values="2.0"
            result="VIBRANT_EDGE"
          />

          {/* 9. Mask edge refraction strictly to the rim */}
          <feComposite
            in="VIBRANT_EDGE"
            in2="EDGE_MASK"
            operator="in"
            result="EDGE_REFRACTED"
          />

          {/* 10. Invert edge mask to isolate pristine center */}
          <feComponentTransfer in="EDGE_MASK" result="INVERTED_MASK">
            <feFuncA type="table" tableValues="1 0" />
          </feComponentTransfer>
          <feComposite
            in="CENTER_ORIGINAL"
            in2="INVERTED_MASK"
            operator="in"
            result="CENTER_CLEAN"
          />

          {/* 11. Final output: refracted chromatic rim over crystal-clear center */}
          <feComposite in="EDGE_REFRACTED" in2="CENTER_CLEAN" operator="over" />
        </filter>
      </defs>
    </svg>
  );
}

/**
 * LiquidGlass Component
 */
export const LiquidGlass = forwardRef(function LiquidGlass(
  {
    children,
    displacementScale = 140,
    blurAmount = 0,
    saturation = 200,
    aberrationIntensity = 7,
    elasticity = 0.22,
    cornerRadius = 999,
    mouseContainer = null,
    className = '',
    padding = '0.625rem 1.5rem',
    overLight = false,
    style = {},
    onClick,
  },
  ref
) {
  const containerRef = useRef(null);
  const filterId = 'lg-' + useId().replace(/:/g, '');
  const [size, setSize] = useState({ width: 220, height: 48 });
  const [mapUrl, setMapUrl] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [globalMousePos, setGlobalMousePos] = useState({ x: 0, y: 0 });

  const isFirefox =
    typeof navigator !== 'undefined' &&
    navigator.userAgent.toLowerCase().includes('firefox');

  // Measure container and generate custom capsule displacement map
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const measure = () => {
      const rect = el.getBoundingClientRect();
      const w = Math.round(rect.width) || 220;
      const h = Math.round(rect.height) || 48;
      if (w !== size.width || h !== size.height) {
        setSize({ width: w, height: h });
      }
    };

    measure();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(() => measure());
      ro.observe(el);
      return () => ro.disconnect();
    } else {
      window.addEventListener('resize', measure);
      return () => window.removeEventListener('resize', measure);
    }
  }, []);

  // Re-generate map when dimensions change
  useEffect(() => {
    if (size.width > 0 && size.height > 0) {
      const url = generateCapsuleDisplacementMap(
        size.width,
        size.height,
        cornerRadius
      );
      setMapUrl(url);
    }
  }, [size.width, size.height, cornerRadius]);

  // Pointer tracking for cursor sheen and elasticity
  const handleMouseMove = useCallback(
    (e) => {
      const container = mouseContainer?.current || containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const centerX = rect.left + rect.width / 2;
      const centerY = rect.top + rect.height / 2;

      setMouseOffset({
        x: ((e.clientX - centerX) / (rect.width / 2)) * 50,
        y: ((e.clientY - centerY) / (rect.height / 2)) * 50,
      });
      setGlobalMousePos({
        x: e.clientX,
        y: e.clientY,
      });
    },
    [mouseContainer]
  );

  useEffect(() => {
    const container = mouseContainer?.current || containerRef.current;
    if (!container) return;
    container.addEventListener('mousemove', handleMouseMove);
    return () => container.removeEventListener('mousemove', handleMouseMove);
  }, [handleMouseMove, mouseContainer]);

  // Elastic translation calculation
  const calculateElasticTransform = useCallback(() => {
    if (!elasticity || !globalMousePos.x || !containerRef.current) {
      return '';
    }
    const rect = containerRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = globalMousePos.x - centerX;
    const deltaY = globalMousePos.y - centerY;
    const dist = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
    const activationZone = 180;

    if (dist > activationZone || dist === 0) return '';
    const factor = (1 - dist / activationZone) * elasticity * 6;
    const pullX = (deltaX / dist) * factor;
    const pullY = (deltaY / dist) * factor;
    return `translate(${pullX.toFixed(1)}px, ${pullY.toFixed(1)}px)`;
  }, [elasticity, globalMousePos]);

  // TRUE Zero-Blur Backdrop: When blurAmount is 0, blur is strictly 0px!
  const backdropFilterValue =
    blurAmount > 0
      ? `blur(${Math.max(1, blurAmount * 16)}px) saturate(${saturation}%)`
      : `blur(0px) saturate(${saturation}%)`;

  const elasticTransform = calculateElasticTransform();
  const activeTransform = isActive && onClick ? 'scale(0.97)' : '';
  const combinedTransform = [elasticTransform, activeTransform]
    .filter(Boolean)
    .join(' ');

  return (
    <div
      ref={(el) => {
        containerRef.current = el;
        if (typeof ref === 'function') ref(el);
        else if (ref && 'current' in ref) ref.current = el;
      }}
      className={`liquid-glass-host relative inline-flex items-center justify-center ${className} ${
        onClick ? 'cursor-pointer' : ''
      }`}
      style={{
        position: 'relative',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: `${cornerRadius}px`,
        transform: combinedTransform || 'none',
        transition: 'transform 0.15s ease-out',
        ...style,
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => {
        setIsHovered(false);
        setMouseOffset({ x: 0, y: 0 });
      }}
      onMouseDown={() => setIsActive(true)}
      onMouseUp={() => setIsActive(false)}
      onClick={onClick}
    >
      {/* SVG Displacement Filter definition */}
      <GlassFilter
        id={filterId}
        displacementMapUrl={mapUrl}
        displacementScale={displacementScale}
        aberrationIntensity={aberrationIntensity}
      />

      {/* Layer 1: The Refractive Warp (Chromium SVG displacement or Firefox fallback) */}
      <span
        className="glass__warp"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: `${cornerRadius}px`,
          pointerEvents: 'none',
          backgroundColor: overLight
            ? 'rgba(17, 17, 19, 0.52)'
            : 'rgba(255, 255, 255, 0.72)',
          backdropFilter: backdropFilterValue,
          WebkitBackdropFilter: backdropFilterValue,
          filter: isFirefox ? 'none' : `url(#${filterId})`,
          zIndex: 0,
        }}
      />

      {/* Layer 2: Specular Bevel Rim (Hairline white top highlight + bottom caustic bounce) */}
      <span
        className="glass__specular-rim"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: `${cornerRadius}px`,
          pointerEvents: 'none',
          boxShadow: `
            inset 0 1.5px 0.5px rgba(255, 255, 255, 0.92),
            inset 0 -1.5px 1.5px rgba(255, 255, 255, 0.28),
            inset 1.5px 0 2px rgba(255, 255, 255, 0.35),
            inset -1.5px 0 2px rgba(255, 255, 255, 0.35),
            0 4px 16px rgba(17, 17, 19, 0.08)
          `,
          border: overLight
            ? '1px solid rgba(255, 255, 255, 0.35)'
            : '1px solid rgba(255, 255, 255, 0.85)',
          zIndex: 1,
        }}
      />

      {/* Layer 3: Interactive Cursor-Tracking Caustic Sheen */}
      <span
        className="glass__caustic-sheen"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: `${cornerRadius}px`,
          pointerEvents: 'none',
          background: `radial-gradient(
            circle 100px at calc(50% + ${mouseOffset.x * 0.8}%) calc(50% + ${
            mouseOffset.y * 0.8
          }%),
            rgba(255, 255, 255, ${isHovered ? '0.45' : '0.22'}) 0%,
            rgba(255, 255, 255, ${isHovered ? '0.12' : '0.04'}) 45%,
            transparent 75%
          )`,
          mixBlendMode: 'overlay',
          opacity: 0.9,
          transition: 'background 0.08s ease-out',
          zIndex: 2,
        }}
      />

      {/* Layer 4: Spectral Chromatic Edge Dispersion Ring */}
      <span
        className="glass__prismatic-rim"
        style={{
          position: 'absolute',
          inset: 0,
          borderRadius: `${cornerRadius}px`,
          pointerEvents: 'none',
          boxShadow: `
            inset 2px 0 3px rgba(255, 80, 120, 0.22),
            inset -2px 0 3px rgba(80, 160, 255, 0.22),
            inset 0 2px 3px rgba(255, 220, 100, 0.15)
          `,
          mixBlendMode: 'screen',
          opacity: 0.85,
          zIndex: 3,
        }}
      />

      {/* Layer 5: Inner Children (Buttons, Text, Links) */}
      <div
        className="glass__content"
        style={{
          position: 'relative',
          zIndex: 4,
          padding,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {children}
      </div>
    </div>
  );
});

export default LiquidGlass;
