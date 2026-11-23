// Aftertone v2.7.0 — Reusable Liquid Glass button / pill wrapper
// Wraps native <LiquidGlass> with high-contrast typography, zero-blur crystal
// refraction preset, and direct purchase modal / navigation hooks.
import React, { forwardRef, useEffect, useRef } from 'react';
import LiquidGlass from './LiquidGlass.jsx';

// True Zero-Blur Rainbow-Edge Crystal Glass preset
const CLEAR_PRESET = {
  blurAmount: 0.04,
  displacementScale: 38,
  aberrationIntensity: 1.5,
  saturation: 155,
  elasticity: 0.12,
  cornerRadius: 9999,
};

const GlassButton = forwardRef(
  (
    {
      overLight = false,
      elasticity: elasticityProp,
      href,
      onClick,
      children,
      className = '',
      style = {},
      padding = '0.625rem 1.5rem',
      fontSize = 'var(--text-sm, 0.875rem)',
      innerHTML,
      asTag,
      ...rest
    },
    forwardedRef
  ) => {
    const containerRef = useRef(null);

    // Forward ref to parent
    useEffect(() => {
      if (!forwardedRef) return;
      if (typeof forwardedRef === 'function') {
        forwardedRef(containerRef.current);
      } else if ('current' in forwardedRef) {
        forwardedRef.current = containerRef.current;
      }
    }, [forwardedRef]);

    const glassProps = { ...CLEAR_PRESET, overLight };
    if (elasticityProp !== undefined) {
      glassProps.elasticity = elasticityProp;
    }

    const ChildTag = asTag || (href ? 'a' : 'button');
    const colorStyle = overLight ? '#ffffff' : '#111113';

    const handleClick = (e) => {
      if (onClick) onClick(e);
      if (rest['data-open-purchase'] !== undefined) {
        e.preventDefault();
        if (typeof window.openPurchaseModal === 'function') {
          window.openPurchaseModal();
        }
      }
    };

    return (
      <LiquidGlass
        ref={containerRef}
        {...glassProps}
        mouseContainer={containerRef}
        className={className}
        padding="0"
        style={style}
        onClick={handleClick}
      >
        <ChildTag
          href={href}
          className={className}
          style={{
            position: 'relative',
            zIndex: 2,
            background: 'transparent',
            border: 'none',
            outline: 'none',
            boxShadow: 'none',
            color: colorStyle,
            fontWeight: 500,
            fontSize,
            letterSpacing: 'var(--tracking-tight, -0.035em)',
            whiteSpace: 'nowrap',
            padding,
            textShadow:
              colorStyle === '#111113'
                ? '0 1px 0 rgba(255,255,255,0.45)'
                : '0 1px 2px rgba(0,0,0,0.5)',
            textDecoration: 'none',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer',
          }}
          {...rest}
          dangerouslySetInnerHTML={
            innerHTML ? { __html: innerHTML } : undefined
          }
        >
          {!innerHTML ? children : null}
        </ChildTag>
      </LiquidGlass>
    );
  }
);

GlassButton.displayName = 'GlassButton';

export default GlassButton;
