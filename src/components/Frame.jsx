import { useState } from 'react';

/**
 * An image that never breaks: if the photograph has not been supplied yet,
 * the frame falls back to a stone-textured placeholder carrying the file name,
 * so the layout always looks finished.
 */
export default function Frame({
  src,
  alt,
  label,
  className = '',
  quiet = false,
  eager = false,
  children,
}) {
  const [missing, setMissing] = useState(false);

  const classes = [
    'frame',
    quiet ? 'frame--quiet' : '',
    missing ? 'is-empty' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <figure className={classes} data-ph={label || src}>
      <img
        src={src}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setMissing(true)}
      />
      {children}
    </figure>
  );
}
