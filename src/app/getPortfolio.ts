import { cache } from "react";
import type { Portfolio } from "./portfolio";

export const portfolioApi = (resource: string) =>
  `${(process.env.PORTFOLIO_API_URL ?? "https://www.ahmed.alaa1144.apis.mrbotusa.com").replace(/\/$/, "")}/api/${resource}/${process.env.PORTFOLIO_USER_ID ?? "1"}`;

const fallback: Portfolio = {
  name: "Ahmed Alaa",
  job_title: "Full-stack web developer",
  description: "I craft responsive web applications where technologies meet creativity.\nBuilding exceptional digital experiences with modern full stack frameworks.",
  email: "ahmed.alla56756@gmail.com",
  phone: "+20 1207213250",
  tech: null,
  social: {
    github: "https://github.com/Ahmedalla1144",
    linkedin: "https://linkedin.com/in/ahmed-alaa1144",
    instagram: "https://www.instagram.com/ahmed_alla3/",
    facebook: "https://www.facebook.com/ahmed.alla.313",
    whatsapp: "https://wa.me/201207213250",
  },
};

export const getPortfolio = cache(async (): Promise<Portfolio> => {
  try {
    const response = await fetch(portfolioApi("portfolio"), {
      next: { revalidate: 60 },
      signal: AbortSignal.timeout(5000),
    });
    if (response.ok) {
      const { data } = await response.json() as { data: Portfolio };
      return data;
    }
  } catch {
    // Keep the existing public profile available when the API is unreachable.
  }

  return fallback;
});
