export default function CorridorMap() {
  return (
    <figure className="corridor-map">
      <svg
        viewBox="0 0 560 360"
        width="560"
        height="360"
        role="img"
        aria-label="Schematic freight corridor map from Nairobi and Mombasa across four Kenya–Tanzania border crossings into Tanzania"
        style={{ width: "100%", height: "auto", display: "block" }}
      >
        {/* Subtle region labels */}
        <text x="28" y="34" fill="currentColor" opacity="0.42" fontSize="11" letterSpacing="2">
          KENYA
        </text>
        <text x="28" y="336" fill="currentColor" opacity="0.42" fontSize="11" letterSpacing="2">
          TANZANIA (NATIONWIDE)
        </text>

        {/* Kenya–Tanzania border dashed rule */}
        <line
          x1="28"
          y1="196"
          x2="532"
          y2="196"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1"
          strokeDasharray="5 5"
        />
        <text x="532" y="186" textAnchor="end" fill="currentColor" opacity="0.45" fontSize="10" letterSpacing="1.4">
          BORDER CROSSINGS
        </text>

        {/* Corridor routes from Nairobi to the 4 crossings */}
        <g fill="none" stroke="#b68235" strokeWidth="1.6" strokeOpacity="0.85">
          {/* Nairobi -> Isebania/Sirari */}
          <path d="M 270 76 C 205 110, 128 140, 86 196" />
          {/* Nairobi -> Namanga */}
          <path d="M 270 76 C 248 122, 224 152, 206 196" />
          {/* Nairobi -> Taveta–Holili */}
          <path d="M 270 76 C 296 122, 326 152, 344 196" />
          {/* Nairobi -> Mombasa */}
          <path d="M 270 76 C 352 96, 420 118, 474 148" strokeDasharray="3 3" strokeOpacity="0.6" />
          {/* Mombasa -> Horohoro/Lunga Lunga */}
          <path d="M 474 148 C 474 168, 466 180, 456 196" />
          {/* Mombasa -> Taveta–Holili */}
          <path d="M 474 148 C 428 164, 382 178, 344 196" strokeDasharray="3 3" strokeOpacity="0.55" />
        </g>

        {/* Onward routes into Tanzania */}
        <g fill="none" stroke="#7d5411" strokeWidth="1.4" strokeOpacity="0.55">
          <path d="M 86 196 C 102 246, 152 274, 240 296" />
          <path d="M 206 196 C 216 238, 244 268, 286 296" />
          <path d="M 344 196 C 344 238, 336 268, 322 296" />
          <path d="M 456 196 C 436 244, 392 274, 344 296" />
        </g>

        {/* Origin: Nairobi HQ */}
        <g transform="translate(270, 76)">
          <circle r="11" fill="#b68235" fillOpacity="0.16" />
          <circle r="5" fill="#7d5411" />
          <text x="0" y="-18" textAnchor="middle" fill="currentColor" fontSize="13" fontWeight="600">
            Nairobi (HQ)
          </text>
        </g>

        {/* Connected Office: Mombasa */}
        <g transform="translate(474, 148)">
          <circle r="8" fill="#b68235" fillOpacity="0.14" />
          <circle r="4" fill="#7d5411" />
          <text x="0" y="-14" textAnchor="middle" fill="currentColor" fontSize="12" fontWeight="600">
            Mombasa
          </text>
        </g>

        {/* 4 Border Crossings */}
        {[
          { x: 86, label: "Isebania / Sirari" },
          { x: 206, label: "Namanga" },
          { x: 344, label: "Taveta–Holili" },
          { x: 456, label: "Horohoro" },
        ].map((crossing) => (
          <g key={crossing.label} transform={`translate(${crossing.x}, 196)`}>
            <circle r="4.5" fill="#f3f2f2" stroke="#7d5411" strokeWidth="1.8" />
            <text x="0" y="20" textAnchor="middle" fill="#7d5411" fontSize="11" fontWeight="600">
              {crossing.label}
            </text>
          </g>
        ))}

        {/* Destination hub indicator */}
        <g transform="translate(296, 298)">
          <circle r="4" fill="currentColor" fillOpacity="0.65" />
          <text x="0" y="20" textAnchor="middle" fill="currentColor" opacity="0.78" fontSize="11.5">
            Arusha · Moshi · Mwanza · Dar es Salaam &amp; beyond
          </text>
        </g>
      </svg>
    </figure>
  );
}
