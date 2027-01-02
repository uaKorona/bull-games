import type { SVGProps } from 'react'
export function Bull({
  sad,
  ...props
}: SVGProps<SVGSVGElement> & { sad: boolean }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      {...props}
      viewBox="-154 -126 318 240"
    >
      <defs>
        <g id="eye">
          <ellipse rx="16" ry="21" fill="white" />
          <ellipse
            cx={sad ? 0 : 5}
            cy={sad ? 7 : 2}
            rx="10"
            ry="14"
            fill="#311e29"
          />
          <circle cx={sad ? 3 : 8} cy={sad ? 1 : -4} r="4" fill="white" />
        </g>
        <g id="leg">
          <rect width="23" height="45" rx="11" fill="#864332" />
          <rect y="31" width="24" height="15" rx="6" fill="#402738" />
        </g>
      </defs>
      <g transform="translate(0 0)" strokeLinecap="round">
        <ellipse cy="85" rx="123" ry="21" fill="#65b54f" />
        <path
          d="M-81 5Q-124 9 -126 -33"
          fill="none"
          stroke="#72342b"
          strokeWidth="8"
        />
        <path
          d="M-125 -23Q-151 -39 -125 -61Q-105 -39 -125 -23"
          fill="#472937"
        />
        <use href="#leg" x="-60" y="37" />
        <use href="#leg" x="20" y="37" />
        <rect x="-98" y="-48" width="162" height="118" rx="58" fill="#a65132" />
        <path
          d="M-89 -9Q-72 -53 -24 -38"
          stroke="#d37844"
          strokeWidth="10"
          fill="none"
        />
        <use href="#leg" x="-82" y="45" />
        <use href="#leg" x="-5" y="45" />
        <g transform="translate(54 -14) rotate(-6)">
          <path
            fill="#69332a"
            d="M-50 -34Q-125 -63 -95 -17Q-76 6 -50 -8M50 -34Q125 -63 95 -17Q76 6 50 -8"
          />
          <path
            fill="#fff4cf"
            d="M-35 -50Q-86 -37 -89 -99Q-69 -69 -34 -79M35 -50Q86 -37 89 -99Q69 -69 34 -79"
          />
          <rect
            x="-72"
            y="-80"
            width="144"
            height="136"
            rx="58"
            fill="#b65b36"
          />
          <path
            fill="#63312b"
            d="M-43 -66Q-42 -87 -16 -83L-25 -96Q-8 -99 4 -89Q17 -109 38 -94L26 -83Q46 -81 43 -65Q33 -55 13 -64Q-2 -42 -15 -64Q-31 -54 -43 -66"
          />
          <use href="#eye" x="-29" y="-20" />
          <use href="#eye" x="32" y="-20" />
          {sad && (
            <path
              d="M-49 -40 Q-34 -41 -18 -51 M21 -51 Q37 -41 52 -40"
              fill="none"
              stroke="#51272a"
              strokeWidth="7"
            />
          )}
          <ellipse cy="28" rx="64" ry="39" fill="#ffab90" />
          <g fill="#823b34">
            <ellipse cx="-23" cy="18" rx="7" ry="10" />
            <ellipse cx="25" cy="18" rx="7" ry="10" />
          </g>
          <path
            d={sad ? 'M-19 51 Q3 28 25 51' : 'M-14 40Q3 58 24 37'}
            fill="none"
            stroke="#623035"
            strokeWidth="5"
          />
        </g>
      </g>
    </svg>
  )
}
