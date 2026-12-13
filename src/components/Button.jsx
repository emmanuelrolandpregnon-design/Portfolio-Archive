import { forwardRef } from 'react';
import { useMagnetic } from '../hooks/useMagnetic';

/**
 * Primary interactive button with optional magnetic hover and variants.
 */
export const Button = forwardRef(function Button(
  {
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
    <button
      ref={combinedRef}
      className={`btn btn--${variant} btn--${size} ${magnetic ? 'btn--magnetic' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </button>
  );
});
