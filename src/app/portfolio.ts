export const socialPlatforms = ["github", "linkedin", "instagram", "facebook", "whatsapp"] as const;
export type SocialLinks = Record<(typeof socialPlatforms)[number], string | null>;
export type Technology = { name: string; icon: string; icon_url?: string };
export type Portfolio = {
  name: string;
  job_title: string;
  description: string;
  email: string;
  phone: string;
  tech: Technology[] | null;
  social: SocialLinks;
};
