export default function ApexMark({ className = '', glyphClassName = '' }) {
  return (
    <span className={`apex-mark ${className}`.trim()}>
      <svg
        className={`apex-mark__glyph ${glyphClassName}`.trim()}
        viewBox="0 0 100 140"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M50 8V132" />
        <circle cx="50" cy="70" r="25" />
      </svg>
      <span className="apex-mark__word">Ap</span>
      <svg
        className={`apex-mark__glyph ${glyphClassName}`.trim()}
        viewBox="0 0 100 140"
        aria-hidden="true"
        focusable="false"
      >
        <path d="M24 48H84" />
        <path d="M24 92H84" />
        <path d="M24 48C10 62 10 78 24 92" />
        <path d="M84 30V110" />
      </svg>
      <span className="apex-mark__word">x</span>
    </span>
  );
}
