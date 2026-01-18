import { css, cva } from "../styled-system/css";
import { hstack, vstack } from "../styled-system/patterns";

const WeatherIcon = (
  <svg
    width="68"
    height="68"
    viewBox="0 0 68 68"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M34 5.66669V11.3334"
      stroke="black"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M13.9683 13.9683L17.9633 17.9633"
      stroke="black"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M56.6667 34H62.3333"
      stroke="black"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M54.0317 13.9683L50.0367 17.9633"
      stroke="black"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M45.1832 35.8417C45.5319 33.7294 45.2752 31.5616 44.4428 29.5892C43.6104 27.6168 42.2364 25.9205 40.4799 24.6967C38.7233 23.4729 36.656 22.7716 34.5174 22.6741C32.3788 22.5766 30.2563 23.0868 28.3957 24.1457"
      stroke="black"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <path
      d="M36.8333 62.3333H19.8333C17.1529 62.3328 14.5277 61.5718 12.2625 60.1388C9.99725 58.7058 8.18507 56.6596 7.03638 54.2378C5.88769 51.816 5.44964 49.118 5.77309 46.4571C6.09654 43.7963 7.16823 41.2818 8.86369 39.2058C10.5591 37.1297 12.8088 35.5772 15.3513 34.7287C17.8939 33.8801 20.625 33.7702 23.2275 34.4119C25.83 35.0535 28.197 36.4204 30.0537 38.3536C31.9104 40.2868 33.1806 42.7071 33.7167 45.3333H36.8333C39.0877 45.3333 41.2497 46.2289 42.8437 47.8229C44.4378 49.417 45.3333 51.579 45.3333 53.8333C45.3333 56.0877 44.4378 58.2497 42.8437 59.8437C41.2497 61.4378 39.0877 62.3333 36.8333 62.3333Z"
      stroke="#6B7280"
      stroke-width="4"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

const PrecipitationIcon = (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <g clip-path="url(#clip0_495_243)">
      <path
        d="M9.33334 7.58331V12.25"
        stroke="#6B7280"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M4.66666 7.58331V12.25"
        stroke="#6B7280"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M7 8.75V13.4167"
        stroke="#6B7280"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
      <path
        d="M11.6667 9.67166C12.2799 9.40309 12.7821 8.93174 13.0889 8.33673C13.3957 7.74172 13.4885 7.05927 13.3517 6.40394C13.2149 5.74861 12.8568 5.16029 12.3375 4.73773C11.8183 4.31518 11.1695 4.08412 10.5 4.08333H9.765C9.58009 3.3673 9.22766 2.70547 8.73676 2.15238C8.24586 1.59929 7.63055 1.17079 6.94153 0.902191C6.25251 0.633593 5.50953 0.532589 4.77381 0.607504C4.0381 0.68242 3.33072 0.93111 2.70999 1.33308C2.08925 1.73504 1.57294 2.27878 1.20359 2.91946C0.83425 3.56014 0.622458 4.27943 0.585673 5.01803C0.548887 5.75664 0.688162 6.49341 0.992018 7.16762C1.29587 7.84183 1.75561 8.43417 2.33333 8.89583"
        stroke="#6B7280"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </g>
    <defs>
      <clipPath id="clip0_495_243">
        <rect width="14" height="14" fill="white" />
      </clipPath>
    </defs>
  </svg>
);

const WindsIcon = (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5.59416 2.67753C5.72967 2.54121 5.89676 2.44049 6.08058 2.38431C6.2644 2.32814 6.45926 2.31825 6.64782 2.35553C6.83638 2.3928 7.01281 2.47609 7.16143 2.59799C7.31005 2.71989 7.42624 2.87662 7.49969 3.05424C7.57314 3.23187 7.60156 3.42489 7.58243 3.61615C7.5633 3.80741 7.49721 3.99098 7.39004 4.15054C7.28287 4.3101 7.13793 4.44071 6.96812 4.53076C6.7983 4.62081 6.60887 4.6675 6.41666 4.6667H1.16666M7.34416 11.3225C7.47967 11.4588 7.64676 11.5596 7.83058 11.6157C8.0144 11.6719 8.20926 11.6818 8.39782 11.6445C8.58638 11.6073 8.76281 11.524 8.91143 11.4021C9.06005 11.2802 9.17624 11.1234 9.24969 10.9458C9.32314 10.7682 9.35156 10.5752 9.33243 10.3839C9.3133 10.1927 9.24721 10.0091 9.14004 9.84952C9.03287 9.68996 8.88793 9.55935 8.71812 9.4693C8.5483 9.37925 8.35887 9.33256 8.16666 9.33336H1.16666M10.3425 4.5092C10.5122 4.33996 10.7209 4.21515 10.9503 4.14579C11.1797 4.07643 11.4226 4.06466 11.6576 4.11153C11.8926 4.1584 12.1125 4.26246 12.2977 4.4145C12.4829 4.56655 12.6278 4.7619 12.7196 4.98327C12.8113 5.20464 12.8471 5.44521 12.8238 5.68371C12.8004 5.9222 12.7187 6.15128 12.5858 6.35066C12.4528 6.55005 12.2728 6.71361 12.0616 6.82687C11.8505 6.94013 11.6146 6.9996 11.375 7.00003H1.16666"
      stroke="#6B7280"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
  </svg>
);

export function WeatherCard() {
  const cardRecipe = cva({
    base: {
      rounded: "12px",
      py: "24px",
      px: "20px",
      display: "flex",
      flexDirection: "column",
      gap: "10px",
      alignItems: "flex-start",
      w: "320px",
    },
    variants: {
      kind: {
        outline: {
          borderWidth: "1px",
          borderColor: "#DBDBDB",
          bg: "#FFFFFF",
        },
        elevated: {
          borderWidth: "1px",
          borderColor: "#F2F2F2",
          boxShadow: "0px 3px 4px 0px rgba(0, 0, 0, 0.13)",
          bg: "#ffffff",
        },
        filled: {
          bg: "#F1F1F1",
        },
      },
    },
    defaultVariants: { kind: "elevated" },
  });
  return (
    <div className={css({ bg: "#E0E0E0", minH: "100dvh" })}>
      <div className={cardRecipe()}>
        <div className={vstack({ gap: "6px", alignItems: "start" })}>
          <div className={css({ fontSize: "16px", fontWeight: "semibold" })}>
            United Kingdom
          </div>
          <div className={css({ fontSize: "14px", color: "#6B7280" })}>
            Tue, 12:30 PM
          </div>
        </div>

        <div className={hstack({ gap: "46px" })}>
          <div className={css({ display: "flex", justifyContent: "start" })}>
            <div className={css({ fontSize: "40px", display: "inline-block" })}>
              40
            </div>
            <div className={css({ fontSize: "18px", display: "inline-block" })}>
              oC
            </div>
          </div>
          <div>{WeatherIcon}</div>
        </div>

        <div className={hstack({ gap: "24px", alignItems: "center" })}>
          <div className={hstack({ gap: "8px", alignItems: "center" })}>
            {PrecipitationIcon}
            <span className={css({ fontSize: "14px" })}>4% precipitation</span>
          </div>
          <div className={hstack({ gap: "8px", alignItems: "center" })}>
            {WindsIcon}
            <span className={css({ fontSize: "14px" })}>23 km/h Winds</span>
          </div>
        </div>
      </div>
    </div>
  );
}
