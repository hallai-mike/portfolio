type GooseMode = "Passive" | "Helpful" | "Aggressive";
export function GooseHead({ mood = "Helpful" }: { mood?: GooseMode }) {
  return (
    <g
      stroke="var(--black)"
      strokeWidth="3.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        fill="white"
        d="M39 76Q43 61 40 54C14 53 14 14 42 11L37 4Q47 3 51 10L56 4Q61 6 60 13C84 24 63 53 77 71L55 85Z"
      />
      <path
        fill="#ff9828"
        d="M22 32Q17 38 5 39C-1 42 9 55 30 48L36 41Q26 41 22 32Z"
      />
      {mood === "Aggressive" ? (
        <>
          <path fill="#ff7761" d="M6 43L34 41Q20 62 8 57L17 49Z" />
          <path d="M32 21l12 5" />
        </>
      ) : (
        <path fill="none" strokeWidth="2" d="M6 43Q20 46 34 41" />
      )}
      {mood === "Passive" ? (
        <path d="M34 31q5 7 11 0" fill="none" />
      ) : (
        <ellipse
          cx="39"
          cy="30"
          rx="3.6"
          ry="5.5"
          fill="var(--black)"
          stroke="none"
        />
      )}
      <ellipse cx="51" cy="39" rx="6" ry="3.5" fill="#ffb297" stroke="none" />
      <path
        fill="var(--blue)"
        d="M70 64Q84 52 96 57L85 67L96 76Q80 79 70 69Z"
      />
      <path fill="var(--blue)" d="M39 62Q54 68 72 59L76 70L48 86L35 73Z" />
      <path fill="none" stroke="white" strokeWidth="2.5" d="M44 72l5 5 10-7" />
    </g>
  );
}

export default function GooseMascot({ mood }: { mood: GooseMode }) {
  return (
    <svg
      className="goose-art"
      viewBox="0 0 190 180"
      role="img"
      aria-label={mood + " goose"}
      stroke="var(--black)"
      strokeWidth="3.5"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <ellipse
        cx="98"
        cy="169"
        rx="74"
        ry="6"
        fill="#262457"
        opacity=".13"
        stroke="none"
      />
      {mood !== "Passive" && (
        <path
          fill="#ff9828"
          d="M81 129L59 151Q34 137 37 150L30 153L60 164L92 137ZM117 131L128 157Q106 157 107 165L100 169H141L127 129Z"
        />
      )}
      <g transform={mood === "Passive" ? "translate(-15 25)" : undefined}>
        <path
          fill="white"
          d="M75 69C59 90 46 108 63 130C87 159 157 143 168 113L183 96Q172 98 163 94L173 83C139 95 129 80 108 69Z"
        />
        <g transform="translate(38 0)">
          <GooseHead mood={mood} />
        </g>
        {mood === "Passive" && (
          <>
            <path
              fill="white"
              d="M91 107Q108 86 151 109Q148 117 137 118Q142 126 129 125Q107 141 91 122"
            />
            <path
              fill="none"
              stroke="var(--blue)"
              d="M32 25h10L32 36h10M13 3h14L13 17h14"
            />
          </>
        )}
        {mood === "Aggressive" && (
          <>
            <path
              fill="white"
              d="M111 98Q122 63 154 27Q170 15 162 43Q188 24 177 56Q195 52 177 81Q171 106 137 115"
            />
            <path
              fill="none"
              stroke="#eb5026"
              strokeWidth="5"
              d="M30 39L10 29M28 50L3 53M34 61L17 75"
            />
          </>
        )}
        {mood === "Helpful" && (
          <>
            <path
              fill="white"
              d="M75 91Q49 123 28 96Q24 89 32 89Q30 81 42 84L60 86"
            />
            <g transform="rotate(-21 43 84)">
              <rect
                x="26"
                y="56"
                width="33"
                height="54"
                rx="6"
                fill="var(--blue)"
              />
              <circle cx="34" cy="65" r="3" fill="white" strokeWidth="2" />
              <path d="M36 85l5 5 9-10" fill="none" stroke="white" />
            </g>
            <path
              fill="white"
              d="M114 99Q100 117 66 93C55 85 48 92 55 100Q42 98 52 110Q44 114 58 121C93 141 134 127 136 109"
            />
            <path
              fill="none"
              stroke="var(--blue)"
              strokeWidth="4.5"
              d="M14 49L4 44M23 41L17 28M34 41L36 33"
            />
          </>
        )}
      </g>
    </svg>
  );
}
