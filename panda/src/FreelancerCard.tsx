import { css } from "../styled-system/css";
import { stack, hstack, circle } from "../styled-system/patterns";

interface FreelancerCardProps {
  image: string;
  name: string;
  role: string;
  rate: number;
  bio: string;
  price: string;
  status: string;
}

function FreelancerCard(props: FreelancerCardProps) {
  const { image, name, role, rate, bio, price, status } = props;
  return (
    <div
      className={stack({
        bg: { base: "white", _dark: "#272727" },
        rounded: "8px",
        p: "24px",
        gap: "16px",
        w: "370px",
        color: { base: "#262626", _dark: "white" },
      })}
    >
      <div
        className={css({
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        })}
      >
        {/* 프로필 */}
        <div
          className={hstack({
            gap: "16px",
          })}
        >
          <img
            className={circle({ size: "43px", objectFit: "cover" })}
            src={image}
          />
          <div className={stack({ gap: "2px" })}>
            <div className={css({ fontSize: "16px", fontWeight: "semibold" })}>
              {name}
            </div>
            <div className={css({ fontSize: "14px", fontWeight: "medium" })}>
              {role}
            </div>
          </div>
        </div>
        <div>
          <div
            className={hstack({
              gap: "4px",
            })}
          >
            <div className={css({ fontWeight: "semibold" })}>{rate}</div>
            <svg
              width="15"
              height="15"
              viewBox="0 0 15 15"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7.41667 0.75L9.47667 4.92333L14.0833 5.59667L10.75 8.84333L11.5367 13.43L7.41667 11.2633L3.29667 13.43L4.08333 8.84333L0.75 5.59667L5.35667 4.92333L7.41667 0.75Z"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
      <div
        className={css({
          display: "flex",
          color: { base: "#434343", _dark: "#f5f5f5" },
        })}
      >
        {/* 내용 */}
        {bio}
      </div>
      <div
        className={hstack({
          justifyContent: "space-between",
        })}
      >
        <div
          className={hstack({
            gap: "24px",
            fontWeight: "semibold",
            fontSize: "14px",
          })}
        >
          <div>{price}</div>
          <div>{status}</div>
        </div>
        <div className={hstack({ gap: "12px" })}>
          <button
            className={css({
              borderColor: { base: "#EDEDED", _dark: "#424242" },
              borderWidth: "1px",
              rounded: "5px",
              p: "10px",
            })}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12.75 8.75C12.75 9.10362 12.6095 9.44276 12.3595 9.69281C12.1094 9.94286 11.7703 10.0833 11.4167 10.0833H3.41667L0.75 12.75V2.08333C0.75 1.72971 0.890476 1.39057 1.14052 1.14052C1.39057 0.890476 1.72971 0.75 2.08333 0.75H11.4167C11.7703 0.75 12.1094 0.890476 12.3595 1.14052C12.6095 1.39057 12.75 1.72971 12.75 2.08333V8.75Z"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
          <button
            className={css({
              borderColor: { base: "#EDEDED", _dark: "#424242" },
              borderWidth: "1px",
              rounded: "5px",
              p: "10px",
            })}
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 14 14"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M11.0833 8.16667C11.9525 7.315 12.8333 6.29417 12.8333 4.95833C12.8333 4.10743 12.4953 3.29138 11.8936 2.6897C11.2919 2.08802 10.4759 1.75 9.62496 1.75C8.59829 1.75 7.87496 2.04167 6.99996 2.91667C6.12496 2.04167 5.40163 1.75 4.37496 1.75C3.52406 1.75 2.708 2.08802 2.10633 2.6897C1.50465 3.29138 1.16663 4.10743 1.16663 4.95833C1.16663 6.3 2.04163 7.32083 2.91663 8.16667L6.99996 12.25L11.0833 8.16667Z"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}

export default FreelancerCard;
