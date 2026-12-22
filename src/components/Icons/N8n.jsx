import React from 'react'

export const N8n = props => (
  <svg viewBox="0 0 32 32" fill="none" {...props}>
    <rect width="32" height="32" rx="10" fill="url(#n8n_svg__paint0_linear)" />
    <g filter="url(#n8n_svg__filter0_d)">
      <g
        stroke="#fff"
        strokeWidth="13"
        strokeLinecap="round"
        transform="translate(16 16) scale(0.1) translate(-160 -160)"
      >
        <circle cx="66.3" cy="159.5" r="18.3" />
        <circle cx="128.4" cy="159.5" r="18.3" />
        <circle cx="252.5" cy="122.3" r="18.3" />
        <circle cx="227.7" cy="196.7" r="18.3" />
        <path d="M84.6 159.5h7.2M146.7 159.5H166c10 0 16-6.5 16-16.5v-3c0-11 7-17.7 18-17.7h34.2M166 159.5c10 0 16 6.5 16 16.5v3c0 11 7 17.7 18 17.7h9.4" />
      </g>
    </g>
    <defs>
      <linearGradient
        id="n8n_svg__paint0_linear"
        x1="4.487"
        y1="28.638"
        x2="31.249"
        y2="1.55"
        gradientUnits="userSpaceOnUse"
      >
        <stop stopColor="#E8406B" />
        <stop offset="1" stopColor="#FF8AA6" />
      </linearGradient>
      <filter
        id="n8n_svg__filter0_d"
        x="0"
        y="0"
        width="32"
        height="32"
        filterUnits="userSpaceOnUse"
        colorInterpolationFilters="sRGB"
      >
        <feFlood floodOpacity="0" result="BackgroundImageFix" />
        <feColorMatrix
          in="SourceAlpha"
          values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
          result="hardAlpha"
        />
        <feOffset dy="0.326" />
        <feGaussianBlur stdDeviation="0.816" />
        <feComposite in2="hardAlpha" operator="out" />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.1 0" />
        <feBlend in2="BackgroundImageFix" result="effect1_dropShadow" />
        <feBlend in="SourceGraphic" in2="effect1_dropShadow" result="shape" />
      </filter>
    </defs>
  </svg>
)

export default N8n
