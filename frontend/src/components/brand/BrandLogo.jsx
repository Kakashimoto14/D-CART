/** The D'Cart mark. The wordmark uses the page font, so it renders the same everywhere. */
export function BrandLogo({ variant = "full", className = "", imageClassName = "" }) {
  const isIcon = variant === "icon";

  return (
    <span className={`inline-flex items-center ${className}`}>
      <svg
        viewBox={isIcon ? "4 18 170 126" : "4 18 500 126"}
        role="img"
        aria-label="D'Cart"
        className={`block max-w-full ${imageClassName}`}
      >
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="M28 62h36l15 45h76l15-58H71" stroke="#FF6B4A" strokeWidth="13" />
          <path d="M27 43h42M13 66h42M27 89h34" stroke="#FFD23F" strokeWidth="10" />
        </g>
        <circle cx="91" cy="127" r="12" fill="currentColor" />
        <circle cx="139" cy="127" r="12" fill="currentColor" />
        <path d="M103 39c11-16 34-5 24 13-7 11-18 18-24 24-6-6-17-13-24-24-10-18 13-29 24-13Z" fill="#FF6B4A" />
        {isIcon ? null : (
          <text
            x="194"
            y="112"
            fill="currentColor"
            fontFamily="Archivo, sans-serif"
            fontSize="92"
            fontWeight="850"
            style={{ fontStretch: "88%" }}
          >
            D&apos;Cart
          </text>
        )}
      </svg>
    </span>
  );
}
