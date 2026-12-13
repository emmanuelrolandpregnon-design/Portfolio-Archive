import { forwardRef } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

/**
 * Primary interactive button with optional magnetic hover and variants.
 * Supports rendering as a router link or another component via the "as" prop.
 */
export const Button = forwardRef(function Button(
  {
    as: Element = 'button',
    variant = 'primary',
    size = 'md',
    magnetic = false,
    className = '',
    children,
    ...props
  },
  ref
) {
  const magneticRef = useMagnetic(magnetic);
  const combinedRef = (node) => {
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
    if (magneticRef) magneticRef.current = node;
  };

  return (
    <Element
      ref={combinedRef}
      className={`btn btn--${variant} btn--${size} ${magnetic ? 'btn--magnetic' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </Element>
  );
});
