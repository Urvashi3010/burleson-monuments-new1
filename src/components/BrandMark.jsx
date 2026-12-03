export default function BrandMark({ className = 'brand-mark' }) {
  return (
    <span className={className} aria-hidden="true">
      <svg viewBox="0 0 44 44" fill="none" stroke="currentColor" strokeWidth="1">
        <path d="M22 3.5 38.5 13v18L22 40.5 5.5 31V13z" />
        <path d="M22 11.5 31.5 17v10L22 32.5 12.5 27V17z" opacity=".55" />
        <path d="M22 17.5v9M18.4 21h7.2" strokeLinecap="round" />
      </svg>
    </span>
  );
}
