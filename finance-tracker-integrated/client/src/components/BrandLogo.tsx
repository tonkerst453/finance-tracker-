type BrandLogoProps = {
  size?: "small" | "regular";
};

export default function BrandLogo({ size = "regular" }: BrandLogoProps) {
  const markSize = size === "small" ? "h-6 w-6" : "h-8 w-8";
  const textSize = size === "small" ? "text-base" : "text-lg";

  return (
    <span className="inline-flex items-center gap-2">
      <svg
        aria-hidden="true"
        className={markSize}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="1" y="1" width="30" height="30" rx="8" fill="#F0A500" />
        <path
          d="M9 10.5h14M9 15.5h9M9 20.5h14M9 25.5h9"
          stroke="#171717"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M22 14v8"
          stroke="#171717"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
      <span className={`font-display font-bold tracking-tight ${textSize}`}>
        Ledger<span className="text-amber">Pro</span>
      </span>
    </span>
  );
}
