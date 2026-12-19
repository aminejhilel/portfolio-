"use client";

export default function SideWatermarks() {
  return (
    <div
      className="sticky top-0 h-0 z-[15] pointer-events-none hidden md:block select-none"
      aria-hidden="true"
    >
      <div className="relative h-screen w-full overflow-hidden">
      {/* Left Watermark: Geometric Code Aperture & Brackets */}
      <svg
        viewBox="0 0 420 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -left-24 lg:-left-16 top-1/2 -translate-y-1/2 w-[360px] lg:w-[460px] h-auto text-red-600 opacity-[0.08]"
      >
        {/* Outer segmented architectural ring */}
        <circle
          cx="180"
          cy="260"
          r="210"
          stroke="currentColor"
          strokeWidth="24"
          strokeDasharray="160 36"
        />
        <circle
          cx="180"
          cy="260"
          r="145"
          stroke="currentColor"
          strokeWidth="12"
          strokeOpacity="0.7"
        />
        {/* Radial spokes */}
        <line x1="180" y1="50" x2="180" y2="115" stroke="currentColor" strokeWidth="18" />
        <line x1="180" y1="405" x2="180" y2="470" stroke="currentColor" strokeWidth="18" />
        <line x1="325" y1="115" x2="282" y2="158" stroke="currentColor" strokeWidth="18" />
        <line x1="325" y1="405" x2="282" y2="362" stroke="currentColor" strokeWidth="18" />
        {/* Code brackets </> */}
        <path
          d="M150 218 L108 260 L150 302"
          stroke="currentColor"
          strokeWidth="18"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <path
          d="M210 218 L252 260 L210 302"
          stroke="currentColor"
          strokeWidth="18"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        <line
          x1="194"
          y1="208"
          x2="166"
          y2="312"
          stroke="currentColor"
          strokeWidth="16"
          strokeLinecap="square"
        />
      </svg>

      {/* Right Watermark: Geometric UI/UX Vector Pen Nib & Isometric Diamond */}
      <svg
        viewBox="0 0 440 520"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute -right-24 lg:-right-16 -bottom-16 lg:-bottom-12 -rotate-12 w-[380px] lg:w-[480px] h-auto text-red-600 opacity-[0.08]"
      >
        {/* Outer architectural diamond frame */}
        <path
          d="M240 44 L430 234 L240 424 L50 234 Z"
          stroke="currentColor"
          strokeWidth="20"
          strokeLinejoin="miter"
        />
        {/* Inner parallel diamond accent */}
        <path
          d="M240 96 L378 234 L240 372 L102 234 Z"
          stroke="currentColor"
          strokeWidth="10"
          strokeOpacity="0.65"
        />
        {/* Stylized Vector Pen Nib */}
        <path
          d="M240 132 L308 236 L274 318 H206 L172 236 Z"
          stroke="currentColor"
          strokeWidth="16"
          strokeLinejoin="miter"
        />
        {/* Pen nib split line & center anchor circle */}
        <line
          x1="240"
          y1="132"
          x2="240"
          y2="216"
          stroke="currentColor"
          strokeWidth="14"
        />
        <circle
          cx="240"
          cy="236"
          r="20"
          stroke="currentColor"
          strokeWidth="14"
        />
        {/* Pen base collar */}
        <rect
          x="198"
          y="334"
          width="84"
          height="24"
          rx="4"
          fill="currentColor"
        />
        {/* Bezier control nodes */}
        <rect x="38" y="222" width="24" height="24" rx="4" fill="currentColor" />
        <rect x="228" y="32" width="24" height="24" rx="4" fill="currentColor" />
        <rect x="228" y="412" width="24" height="24" rx="4" fill="currentColor" />
      </svg>
      </div>
    </div>
  );
}
