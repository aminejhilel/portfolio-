"use client";

export default function SideWatermarks() {
  return (
    <div
      className="sticky top-0 h-0 z-[15] pointer-events-none select-none"
      aria-hidden="true"
    >
      <div className="relative h-screen w-full overflow-hidden">
        {/* Left Watermark: Geometric Code Aperture & Brackets */}
        <svg
          viewBox="0 0 420 520"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -left-16 sm:-left-20 md:-left-24 lg:-left-16 top-1/2 -translate-y-1/2 w-[210px] sm:w-[280px] md:w-[360px] lg:w-[460px] h-auto text-red-600 opacity-[0.05] sm:opacity-[0.06] md:opacity-[0.08]"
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

        {/* Right Watermark: Geometric Hex Core & Terminal Pulse */}
        <svg
          viewBox="0 0 440 440"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="absolute -right-14 sm:-right-20 md:-right-24 lg:-right-16 -bottom-10 sm:-bottom-12 lg:-bottom-10 w-[210px] sm:w-[290px] md:w-[370px] lg:w-[460px] h-auto text-red-600 opacity-[0.05] sm:opacity-[0.06] md:opacity-[0.08]"
        >
          {/* Outer precision hexagon */}
          <path
            d="M220 26 L388 123 L388 317 L220 414 L52 317 L52 123 Z"
            stroke="currentColor"
            strokeWidth="18"
            strokeLinejoin="miter"
          />
          {/* Inner segmented hexagon */}
          <path
            d="M220 74 L346 147 L346 293 L220 366 L94 293 L94 147 Z"
            stroke="currentColor"
            strokeWidth="10"
            strokeDasharray="110 28"
            strokeOpacity="0.7"
          />
          {/* Corner circuit traces */}
          <line x1="220" y1="26" x2="220" y2="74" stroke="currentColor" strokeWidth="14" />
          <line x1="220" y1="366" x2="220" y2="414" stroke="currentColor" strokeWidth="14" />
          <line x1="52" y1="123" x2="94" y2="147" stroke="currentColor" strokeWidth="14" />
          <line x1="388" y1="317" x2="346" y2="293" stroke="currentColor" strokeWidth="14" />
          {/* Inner geometric shield / core */}
          <path
            d="M220 132 L292 166 V228 C292 272 258 304 220 320 C182 304 148 272 148 228 V166 L220 132 Z"
            stroke="currentColor"
            strokeWidth="16"
            strokeLinejoin="miter"
          />
          {/* Terminal prompt >_ inside core */}
          <path
            d="M186 202 L212 224 L186 246"
            stroke="currentColor"
            strokeWidth="15"
            strokeLinecap="square"
            strokeLinejoin="miter"
          />
          <line
            x1="224"
            y1="248"
            x2="256"
            y2="248"
            stroke="currentColor"
            strokeWidth="15"
            strokeLinecap="square"
          />
        </svg>
      </div>
    </div>
  );
}
