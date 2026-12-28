/* ----------------------------- */
/* COMPONENT                     */
/* ----------------------------- */
const BackgroundSVG = () => {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 1440 810"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className="background"
    >
      <defs>
        <linearGradient id="pnFadeX" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="1"></stop>
          <stop offset="0.16" stopColor="#FFFFFF" stopOpacity="0"></stop>
          <stop offset="0.84" stopColor="#FFFFFF" stopOpacity="0"></stop>
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="1"></stop>
        </linearGradient>
        <linearGradient id="pnFadeY" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity="1"></stop>
          <stop offset="0.2" stopColor="#FFFFFF" stopOpacity="0"></stop>
          <stop offset="0.8" stopColor="#FFFFFF" stopOpacity="0"></stop>
          <stop offset="1" stopColor="#FFFFFF" stopOpacity="1"></stop>
        </linearGradient>
      </defs>
      <rect width="1440" height="810" fill="#FFFFFF"></rect>
      <path
        d="M-72 110L72 193M-72 442L72 359M-72 608L72 691M72 193L72 359M72 193L216 110M72 359L216 442M72 691L72 857M72 691L216 608M216 -56L216 110M216 110L360 193M216 442L216 608M216 442L360 359M216 608L360 691M360 193L360 359M360 193L504 110M360 359L504 442M360 691L360 857M360 691L504 608M504 -56L504 110M504 110L648 193M504 442L504 608M504 442L648 359M504 608L648 691M648 193L648 359M648 193L792 110M648 359L792 442M648 691L648 857M648 691L792 608M792 -56L792 110M792 110L936 193M792 442L792 608M792 442L936 359M792 608L936 691M936 193L936 359M936 193L1080 110M936 359L1080 442M936 691L936 857M936 691L1080 608M1080 -56L1080 110M1080 110L1224 193M1080 442L1080 608M1080 442L1224 359M1080 608L1224 691M1224 193L1224 359M1224 193L1368 110M1224 359L1368 442M1224 691L1224 857M1224 691L1368 608M1368 -56L1368 110M1368 110L1512 193M1368 442L1368 608M1368 442L1512 359M1368 608L1512 691"
        fill="none"
        stroke="var(--color-faded-red)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.8"
      ></path>
      <g fill="#FFFFFF" stroke="var(--color-faded-red)" strokeWidth="1.5">
        <circle cx="72" cy="193" r="5"></circle>
        <circle cx="72" cy="359" r="5"></circle>
        <circle cx="72" cy="691" r="5"></circle>
        <circle cx="216" cy="110" r="5"></circle>
        <circle cx="216" cy="442" r="5"></circle>
        <circle cx="360" cy="193" r="5"></circle>
        <circle cx="360" cy="691" r="5"></circle>
        <circle cx="504" cy="110" r="5"></circle>
        <circle cx="504" cy="608" r="5"></circle>
        <circle cx="648" cy="359" r="5"></circle>
        <circle cx="792" cy="110" r="5"></circle>
        <circle cx="792" cy="608" r="5"></circle>
        <circle cx="936" cy="193" r="5"></circle>
        <circle cx="936" cy="359" r="5"></circle>
        <circle cx="1080" cy="608" r="5"></circle>
        <circle cx="1224" cy="193" r="5"></circle>
        <circle cx="1224" cy="691" r="5"></circle>
        <circle cx="1368" cy="110" r="5"></circle>
        <circle cx="1368" cy="442" r="5"></circle>
      </g>
      <g>
        <path
          d="M216 608L216 442L360 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;-332.2;-332.2"
            keyTimes="0;0.0783;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M216 608L216 442L360 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;-332.2;-332.2"
            keyTimes="0;0.0886;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M216 608L216 442L360 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;-332.2;-332.2"
            keyTimes="0;0.1026;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="216" cy="608">
          <animateMotion
            path="M0 0L0 -166L144 -249"
            keyPoints="0;1;1"
            keyTimes="0;0.0714;1"
            calcMode="linear"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M360 359L360 193L504 110L648 193"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 550"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-498.4;-498.4"
            keyTimes="0;0.1071;0.2211;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M360 359L360 193L504 110L648 193"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 598"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-498.4;-498.4"
            keyTimes="0;0.1071;0.2315;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M360 359L360 193L504 110L648 193"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 663"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-498.4;-498.4"
            keyTimes="0;0.1071;0.2454;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="360" cy="359">
          <animateMotion
            path="M0 0L0 -166L144 -249L288 -166"
            keyPoints="0;0;1;1"
            keyTimes="0;0.1071;0.2143;1"
            calcMode="linear"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M648 193L792 110L936 193L1080 110"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 551"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-498.6;-498.6"
            keyTimes="0;0.25;0.364;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M648 193L792 110L936 193L1080 110"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 599"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-498.6;-498.6"
            keyTimes="0;0.25;0.3744;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M648 193L792 110L936 193L1080 110"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 664"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-498.6;-498.6"
            keyTimes="0;0.25;0.3883;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="648" cy="193">
          <animateMotion
            path="M0 0L144 -83L288 0L432 -83"
            keyPoints="0;0;1;1"
            keyTimes="0;0.25;0.3572;1"
            calcMode="linear"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M1080 110L1224 193L1224 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-332.2;-332.2"
            keyTimes="0;0.3928;0.4711;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1080 110L1224 193L1224 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-332.2;-332.2"
            keyTimes="0;0.3928;0.4815;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1080 110L1224 193L1224 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-332.2;-332.2"
            keyTimes="0;0.3928;0.4954;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="1080" cy="110">
          <animateMotion
            path="M0 0L144 83L144 249"
            keyPoints="0;0;1;1"
            keyTimes="0;0.3928;0.4643;1"
            calcMode="linear"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M1224 359L1368 442L1368 608"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-332.2;-332.2"
            keyTimes="0;0.5;0.5783;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1224 359L1368 442L1368 608"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-332.2;-332.2"
            keyTimes="0;0.5;0.5886;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1224 359L1368 442L1368 608"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-332.2;-332.2"
            keyTimes="0;0.5;0.6026;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="1224" cy="359">
          <animateMotion
            path="M0 0L144 83L144 249"
            keyPoints="0;0;1;1"
            keyTimes="0;0.5;0.5714;1"
            calcMode="linear"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M1368 608L1224 691L1080 608L936 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 551"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-498.6;-498.6"
            keyTimes="0;0.6071;0.7211;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1368 608L1224 691L1080 608L936 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 599"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-498.6;-498.6"
            keyTimes="0;0.6071;0.7315;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1368 608L1224 691L1080 608L936 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 664"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-498.6;-498.6"
            keyTimes="0;0.6071;0.7454;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="1368" cy="608">
          <animateMotion
            path="M0 0L-144 83L-288 0L-432 83"
            keyPoints="0;0;1;1"
            keyTimes="0;0.6071;0.7143;1"
            calcMode="linear"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M936 691L792 608L648 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-332.4;-332.4"
            keyTimes="0;0.75;0.8283;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M936 691L792 608L648 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-332.4;-332.4"
            keyTimes="0;0.75;0.8386;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M936 691L792 608L648 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-332.4;-332.4"
            keyTimes="0;0.75;0.8526;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="936" cy="691">
          <animateMotion
            path="M0 0L-144 -83L-288 0"
            keyPoints="0;0;1;1"
            keyTimes="0;0.75;0.8214;1"
            calcMode="linear"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M648 691L504 608L360 691L216 608"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 551"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-498.6;-498.6"
            keyTimes="0;0.8571;0.9712;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M648 691L504 608L360 691L216 608"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 599"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-498.6;-498.6"
            keyTimes="0;0.8571;0.9815;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M648 691L504 608L360 691L216 608"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 664"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-498.6;-498.6"
            keyTimes="0;0.8571;0.9955;1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="648" cy="691">
          <animateMotion
            path="M0 0L-144 -83L-288 0L-432 -83"
            keyPoints="0;0;1;1"
            keyTimes="0;0.8571;0.9643;1"
            calcMode="linear"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M1080 442L936 359L792 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;-332.4;-332.4"
            keyTimes="0;0.1567;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1080 442L936 359L792 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;-332.4;-332.4"
            keyTimes="0;0.1773;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1080 442L936 359L792 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;-332.4;-332.4"
            keyTimes="0;0.2053;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="1080" cy="442">
          <animateMotion
            path="M0 0L-144 -83L-288 0"
            keyPoints="0;1;1"
            keyTimes="0;0.1429;1"
            calcMode="linear"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M792 442L648 359L648 193"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-332.2;-332.2"
            keyTimes="0;0.2143;0.3709;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M792 442L648 359L648 193"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-332.2;-332.2"
            keyTimes="0;0.2143;0.3916;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M792 442L648 359L648 193"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-332.2;-332.2"
            keyTimes="0;0.2143;0.4195;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="792" cy="442">
          <animateMotion
            path="M0 0L-144 -83L-144 -249"
            keyPoints="0;0;1;1"
            keyTimes="0;0.2143;0.3572;1"
            calcMode="linear"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M648 193L792 110L936 193L1080 110"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 551"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-498.6;-498.6"
            keyTimes="0;0.4285;0.6567;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M648 193L792 110L936 193L1080 110"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 599"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-498.6;-498.6"
            keyTimes="0;0.4285;0.6773;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M648 193L792 110L936 193L1080 110"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 664"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-498.6;-498.6"
            keyTimes="0;0.4285;0.7053;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="648" cy="193">
          <animateMotion
            path="M0 0L144 -83L288 0L432 -83"
            keyPoints="0;0;1;1"
            keyTimes="0;0.4285;0.6429;1"
            calcMode="linear"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M1080 110L936 193L936 359L1080 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 550"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-498.4;-498.4"
            keyTimes="0;0.7143;0.9424;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1080 110L936 193L936 359L1080 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 598"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-498.4;-498.4"
            keyTimes="0;0.7143;0.963;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1080 110L936 193L936 359L1080 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 663"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-498.4;-498.4"
            keyTimes="0;0.7143;0.991;1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="1080" cy="110">
          <animateMotion
            path="M0 0L-144 83L-144 249L0 332"
            keyPoints="0;0;1;1"
            keyTimes="0;0.7143;0.9286;1"
            calcMode="linear"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M1224 359L1080 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 218"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;-166.2;-166.2"
            keyTimes="0;0.0994;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1224 359L1080 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 266"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;-166.2;-166.2"
            keyTimes="0;0.1235;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1224 359L1080 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 331"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;-166.2;-166.2"
            keyTimes="0;0.1561;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="1224" cy="359">
          <animateMotion
            path="M0 0L-144 83"
            keyPoints="0;1;1"
            keyTimes="0;0.0834;1"
            calcMode="linear"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M1080 442L1080 608L936 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-332.2;-332.2"
            keyTimes="0;0.1667;0.3494;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1080 442L1080 608L936 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-332.2;-332.2"
            keyTimes="0;0.1667;0.3735;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1080 442L1080 608L936 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-332.2;-332.2"
            keyTimes="0;0.1667;0.4061;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="1080" cy="442">
          <animateMotion
            path="M0 0L0 166L-144 249"
            keyPoints="0;0;1;1"
            keyTimes="0;0.1667;0.3333;1"
            calcMode="linear"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M936 691L1080 608L1224 691L1368 608"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 551"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-498.6;-498.6"
            keyTimes="0;0.4166;0.6828;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M936 691L1080 608L1224 691L1368 608"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 599"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-498.6;-498.6"
            keyTimes="0;0.4166;0.7069;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M936 691L1080 608L1224 691L1368 608"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 664"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-498.6;-498.6"
            keyTimes="0;0.4166;0.7395;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="936" cy="691">
          <animateMotion
            path="M0 0L144 -83L288 0L432 -83"
            keyPoints="0;0;1;1"
            keyTimes="0;0.4166;0.6668;1"
            calcMode="linear"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M1368 608L1368 442L1224 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-332.2;-332.2"
            keyTimes="0;0.7501;0.9328;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1368 608L1368 442L1224 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-332.2;-332.2"
            keyTimes="0;0.7501;0.9569;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M1368 608L1368 442L1224 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-332.2;-332.2"
            keyTimes="0;0.7501;0.9895;1"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="1368" cy="608">
          <animateMotion
            path="M0 0L0 -166L-144 -249"
            keyPoints="0;0;1;1"
            keyTimes="0;0.7501;0.9167;1"
            calcMode="linear"
            dur="18.011s"
            begin="-4.1s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M504 442L504 608L648 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;-332.2;-332.2"
            keyTimes="0;0.1462;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M504 442L504 608L648 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;-332.2;-332.2"
            keyTimes="0;0.1655;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M504 442L504 608L648 691"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;-332.2;-332.2"
            keyTimes="0;0.1916;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="504" cy="442">
          <animateMotion
            path="M0 0L0 166L144 249"
            keyPoints="0;1;1"
            keyTimes="0;0.1334;1"
            calcMode="linear"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M648 691L792 608L792 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-332.2;-332.2"
            keyTimes="0;0.2;0.3462;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M648 691L792 608L792 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-332.2;-332.2"
            keyTimes="0;0.2;0.3654;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M648 691L792 608L792 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-332.2;-332.2"
            keyTimes="0;0.2;0.3915;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="648" cy="691">
          <animateMotion
            path="M0 0L144 -83L144 -249"
            keyPoints="0;0;1;1"
            keyTimes="0;0.2;0.3333;1"
            calcMode="linear"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M792 442L648 359L648 193"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 384"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-332.2;-332.2"
            keyTimes="0;0.4;0.5462;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M792 442L648 359L648 193"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 432"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-332.2;-332.2"
            keyTimes="0;0.4;0.5654;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M792 442L648 359L648 193"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 497"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-332.2;-332.2"
            keyTimes="0;0.4;0.5915;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="792" cy="442">
          <animateMotion
            path="M0 0L-144 -83L-144 -249"
            keyPoints="0;0;1;1"
            keyTimes="0;0.4;0.5333;1"
            calcMode="linear"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M648 193L504 110L360 193L360 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 550"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-498.4;-498.4"
            keyTimes="0;0.5999;0.8129;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M648 193L504 110L360 193L360 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 598"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-498.4;-498.4"
            keyTimes="0;0.5999;0.8321;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M648 193L504 110L360 193L360 359"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 663"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-498.4;-498.4"
            keyTimes="0;0.5999;0.8582;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="648" cy="193">
          <animateMotion
            path="M0 0L-144 -83L-288 0L-288 166"
            keyPoints="0;0;1;1"
            keyTimes="0;0.5999;0.8;1"
            calcMode="linear"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g>
        <path
          d="M360 359L504 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="5.5"
          strokeLinecap="round"
          opacity="0.4"
          strokeDasharray="32 218"
          strokeDashoffset="32"
        >
          <animate
            attributeName="strokeDashoffset"
            values="32;32;-166.2;-166.2"
            keyTimes="0;0.8666;0.9462;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M360 359L504 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="3.6"
          strokeLinecap="round"
          opacity="0.26"
          strokeDasharray="80 266"
          strokeDashoffset="80"
        >
          <animate
            attributeName="strokeDashoffset"
            values="80;80;-166.2;-166.2"
            keyTimes="0;0.8666;0.9655;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <path
          d="M360 359L504 442"
          fill="none"
          stroke="var(--color-faded-red)"
          strokeWidth="2.0"
          strokeLinecap="round"
          opacity="0.18"
          strokeDasharray="145 331"
          strokeDashoffset="145"
        >
          <animate
            attributeName="strokeDashoffset"
            values="145;145;-166.2;-166.2"
            keyTimes="0;0.8666;0.9916;1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animate>
        </path>
        <circle r="6.5" fill="var(--color-faded-red)" cx="360" cy="359">
          <animateMotion
            path="M0 0L144 83"
            keyPoints="0;0;1;1"
            keyTimes="0;0.8666;0.9334;1"
            calcMode="linear"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animateMotion>
        </circle>
      </g>
      <g transform="translate(648 193)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.2138;0.2195;0.2321;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateTransform>
          <g>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1;1;1.32;1;1"
              keyTimes="0;0.3562;0.3676;0.3928;1"
              calcMode="spline"
              keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
              dur="21.015s"
              begin="-2.3s"
              repeatCount="indefinite"
            ></animateTransform>
            <g>
              <animateTransform
                attributeName="transform"
                type="scale"
                values="1;1;1.32;1;1"
                keyTimes="0;0.5324;0.5431;0.5666;1"
                calcMode="spline"
                keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
                dur="22.511s"
                begin="-1.2s"
                repeatCount="indefinite"
              ></animateTransform>
              <circle
                r="46"
                fill="#FFFFFF"
                stroke="var(--color-faded-red)"
                strokeWidth="2"
              ></circle>
              <g transform="scale(0.84)" fill="var(--color-faded-red)">
                <circle cy="-11" r="11"></circle>
                <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
              </g>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(504 442)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.9325;0.9431;0.9667;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="22.511s"
            begin="-1.2s"
            repeatCount="indefinite"
          ></animateTransform>
          <circle
            r="46"
            fill="#FFFFFF"
            stroke="var(--color-faded-red)"
            strokeWidth="2"
          ></circle>
          <g transform="scale(0.84)" fill="var(--color-faded-red)">
            <circle cy="-11" r="11"></circle>
            <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
          </g>
        </g>
      </g>
      <g transform="translate(216 608)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.9638;0.9695;0.9822;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateTransform>
          <circle
            r="46"
            fill="#FFFFFF"
            stroke="var(--color-faded-red)"
            strokeWidth="2"
          ></circle>
          <g transform="scale(0.84)" fill="var(--color-faded-red)">
            <circle cy="-11" r="11"></circle>
            <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
          </g>
        </g>
      </g>
      <g transform="translate(792 442)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.142;0.1534;0.1786;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animateTransform>
          <g>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1;1;1.32;1;1"
              keyTimes="0;0.3324;0.3431;0.3666;1"
              calcMode="spline"
              keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
              dur="22.511s"
              begin="-1.2s"
              repeatCount="indefinite"
            ></animateTransform>
            <circle
              r="46"
              fill="#FFFFFF"
              stroke="var(--color-faded-red)"
              strokeWidth="2"
            ></circle>
            <g transform="scale(0.84)" fill="var(--color-faded-red)">
              <circle cy="-11" r="11"></circle>
              <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(648 691)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.8209;0.8267;0.8393;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateTransform>
          <g>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1;1;1.32;1;1"
              keyTimes="0;0.1325;0.1431;0.1667;1"
              calcMode="spline"
              keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
              dur="22.511s"
              begin="-1.2s"
              repeatCount="indefinite"
            ></animateTransform>
            <circle
              r="46"
              fill="#FFFFFF"
              stroke="var(--color-faded-red)"
              strokeWidth="2"
            ></circle>
            <g transform="scale(0.84)" fill="var(--color-faded-red)">
              <circle cy="-11" r="11"></circle>
              <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(1080 110)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.3567;0.3624;0.375;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateTransform>
          <g>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1;1;1.32;1;1"
              keyTimes="0;0.642;0.6534;0.6786;1"
              calcMode="spline"
              keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
              dur="21.015s"
              begin="-2.3s"
              repeatCount="indefinite"
            ></animateTransform>
            <circle
              r="46"
              fill="#FFFFFF"
              stroke="var(--color-faded-red)"
              strokeWidth="2"
            ></circle>
            <g transform="scale(0.84)" fill="var(--color-faded-red)">
              <circle cy="-11" r="11"></circle>
              <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(1080 442)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.9277;0.9391;0.9643;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="21.015s"
            begin="-2.3s"
            repeatCount="indefinite"
          ></animateTransform>
          <g>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1;1;1.32;1;1"
              keyTimes="0;0.0823;0.0956;0.125;1"
              calcMode="spline"
              keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
              dur="18.011s"
              begin="-4.1s"
              repeatCount="indefinite"
            ></animateTransform>
            <circle
              r="46"
              fill="#FFFFFF"
              stroke="var(--color-faded-red)"
              strokeWidth="2"
            ></circle>
            <g transform="scale(0.84)" fill="var(--color-faded-red)">
              <circle cy="-11" r="11"></circle>
              <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(1224 359)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.4638;0.4695;0.4821;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateTransform>
          <g>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1;1;1.32;1;1"
              keyTimes="0;0.9156;0.9289;0.9584;1"
              calcMode="spline"
              keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
              dur="18.011s"
              begin="-4.1s"
              repeatCount="indefinite"
            ></animateTransform>
            <circle
              r="46"
              fill="#FFFFFF"
              stroke="var(--color-faded-red)"
              strokeWidth="2"
            ></circle>
            <g transform="scale(0.84)" fill="var(--color-faded-red)">
              <circle cy="-11" r="11"></circle>
              <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(936 691)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.7138;0.7195;0.7321;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateTransform>
          <g>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1;1;1.32;1;1"
              keyTimes="0;0.3322;0.3455;0.375;1"
              calcMode="spline"
              keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
              dur="18.011s"
              begin="-4.1s"
              repeatCount="indefinite"
            ></animateTransform>
            <circle
              r="46"
              fill="#FFFFFF"
              stroke="var(--color-faded-red)"
              strokeWidth="2"
            ></circle>
            <g transform="scale(0.84)" fill="var(--color-faded-red)">
              <circle cy="-11" r="11"></circle>
              <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(1368 608)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.5709;0.5766;0.5892;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateTransform>
          <g>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1;1;1.32;1;1"
              keyTimes="0;0.6657;0.679;0.7084;1"
              calcMode="spline"
              keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
              dur="18.011s"
              begin="-4.1s"
              repeatCount="indefinite"
            ></animateTransform>
            <circle
              r="46"
              fill="#FFFFFF"
              stroke="var(--color-faded-red)"
              strokeWidth="2"
            ></circle>
            <g transform="scale(0.84)" fill="var(--color-faded-red)">
              <circle cy="-11" r="11"></circle>
              <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
            </g>
          </g>
        </g>
      </g>
      <g transform="translate(360 359)">
        <g>
          <animateTransform
            attributeName="transform"
            type="scale"
            values="1;1;1.32;1;1"
            keyTimes="0;0.0709;0.0767;0.0893;1"
            calcMode="spline"
            keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
            dur="42.030s"
            begin="0s"
            repeatCount="indefinite"
          ></animateTransform>
          <g>
            <animateTransform
              attributeName="transform"
              type="scale"
              values="1;1;1.32;1;1"
              keyTimes="0;0.7991;0.8098;0.8333;1"
              calcMode="spline"
              keySplines="0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1;0.3 0 0.4 1"
              dur="22.511s"
              begin="-1.2s"
              repeatCount="indefinite"
            ></animateTransform>
            <circle
              r="46"
              fill="#FFFFFF"
              stroke="var(--color-faded-red)"
              strokeWidth="2"
            ></circle>
            <g transform="scale(0.84)" fill="var(--color-faded-red)">
              <circle cy="-11" r="11"></circle>
              <path d="M-21 22C-21 8 -12 2 0 2C12 2 21 8 21 22Z"></path>
            </g>
          </g>
        </g>
      </g>
      <rect width="1440" height="810" fill="url(#pnFadeX)"></rect>
      <rect width="1440" height="810" fill="url(#pnFadeY)"></rect>
    </svg>
  );
};

/* ----------------------------- */
/* EXPORTS                       */
/* ----------------------------- */
export default BackgroundSVG;
