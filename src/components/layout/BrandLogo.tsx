interface BrandLogoProps {
  size?: "sm" | "md";
}

export function BrandLogo({ size = "md" }: BrandLogoProps) {
  const dim = size === "sm" ? "h-7 w-7" : "h-8 w-8";
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={`${dim} shrink-0`}
    >
      <rect width="64" height="64" rx="16" fill="#B91C1C" />
      <rect
        x="4"
        y="4"
        width="56"
        height="56"
        rx="13"
        stroke="#F59E0B"
        strokeWidth="2.5"
        strokeOpacity="0.9"
      />
      <path
        d="M22 18c0-2.5 2-4 2-6.5M32 16c0-2.5 2-4 2-6.5M42 18c0-2.5 2-4 2-6.5"
        stroke="#FCD34D"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      <text
        x="32"
        y="39"
        textAnchor="middle"
        fill="#FAF7F2"
        fontFamily="Georgia, serif"
        fontSize="21"
        fontWeight="700"
        letterSpacing="1"
      >
        KA
      </text>
      <path d="M16 44c3.5 5 9.2 8 16 8s12.5-3 16-8H16z" fill="#F59E0B" />
    </svg>
  );
}
