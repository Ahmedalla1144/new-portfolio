import Link from "next/link";
import { AiFillFacebook, AiFillGithub, AiFillInstagram, AiFillLinkedin, AiOutlineWhatsApp } from "react-icons/ai";
import { styles } from "../Header/styles";

import { socialPlatforms, type SocialLinks } from "../../portfolio";

const icons = {
  github: AiFillGithub,
  linkedin: AiFillLinkedin,
  instagram: AiFillInstagram,
  facebook: AiFillFacebook,
  whatsapp: AiOutlineWhatsApp,
};

export default function Social({ links }: { links: SocialLinks }) {
  return (
    <>
      {socialPlatforms.map((platform) => {
        const href = links[platform];
        if (!href) return null;

        const Icon = icons[platform];
        return (
          <Link key={platform} className={styles.socialIcons} href={href} aria-label={platform}>
            <Icon />
          </Link>
        );
      })}
    </>
  );
}
