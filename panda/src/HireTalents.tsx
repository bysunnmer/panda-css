import { css } from "../styled-system/css";
import { grid, stack, hstack } from "../styled-system/patterns";
import { ColorModeToggle } from "./ColorModeToggle";
import FreelancerCard from "./FreelancerCard";
import { profileData } from "./profile-data";

function HireTalents() {
  return (
    <div
      className={css({
        bg: { base: "#F5F5F5", _dark: "#0A0A0A" },
        color: { base: "#262626", _dark: "#ffffff" },
        py: "120px",
      })}
    >
      <div className={css({ position: "absolute", top: "8px", right: "32px" })}>
        <ColorModeToggle />
      </div>
      <div
        className={hstack({
          maxW: { md: "768px", lg: "1244px" },
          flexDir: { base: "column", lg: "row" },
          mx: "auto",
          alignItems: "flex-start",
          gap: "64px",
          p: "8px",
        })}
      >
        <div
          className={stack({
            alignItems: { base: "flex-start", md: "center", lg: "flex-start" },
            maxW: "407px",
            mx: { base: "unset", md: "auto", lg: "unset" },
          })}
        >
          <div
            className={css({
              fontWeight: "semibold",
              fontSize: { base: "32px", md: "48px" },
            })}
          >
            Hire Talents
          </div>

          <div
            className={css({
              fontSize: "20px",
              color: { base: "#525252", _dark: "#E5E5E5" },
              pt: "16px",
            })}
          >
            Connect with professionals around the world to get your projects
            done easily
          </div>

          <a
            href="#"
            className={css({
              fontSize: "20px",
              fontWeight: "semibold",
              display: "inline-block",
              pt: "32px",
            })}
          >
            View more
          </a>
        </div>

        <div
          className={grid({
            columns: { base: 1, sm: 2 },
            gap: { base: "16px", md: "32px" },
          })}
        >
          {profileData.map((profile, index) => (
            <FreelancerCard
              key={index}
              image={profile.image}
              name={profile.name}
              role={profile.role}
              rate={profile.rate}
              bio={profile.bio}
              price={profile.price}
              status={profile.status}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export default HireTalents;
