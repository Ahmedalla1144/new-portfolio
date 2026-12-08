import { getPortfolio } from "../../getPortfolio";
import Section from "../Section/Section";
import getProjects from "../Projects/getProjects";
import getCountVisits from "./getCountVisits";
import getGithubStats from "./getGithubStats";
import AnimateNumber from "../AnimateNumber/AnimateNumber";

export default async function Acomplishments() {
  const [projects, visitCount, portfolio] = await Promise.all([getProjects(), getCountVisits(), getPortfolio()]);
  const githubStats = await getGithubStats(portfolio.social.github);
  const visits = Number(visitCount?.portfolio_visits);

  const content = (title: number, desc: string) => {
    return (
      <div className="bg-[#212d45] rounded-xl p-[24px] h-[110px] md:h-[135px] md:py-10 font-sans tracking-wider">
        <AnimateNumber className='font-semibold text-[#ffffff] mb-[8px] text-4xl md:text-5xl lg:text-6xl leading-6 md:leading-8 lg:leading-10 tracking-wider' number={title}></AnimateNumber>
        <p className="text-[#ffffffbf] leading-7 text-lg lg:text-3xl pt-3">
          {desc}
        </p>
      </div>
    );
  };
  return (
    <Section title="Personal Acomplishments">
      <div className="grid grid-cols-2 gap-10 max-w-[500px] my-6 md:grid-cols-3 lg:grid-cols-4 lg:max-w-full py-10">
        {content(projects.length, "Projects")}
        {content(Number.isFinite(visits) ? visits : 0, "Visits")}
        {githubStats && content(githubStats.followers, "GitHub Followers")}
        {githubStats && content(githubStats.stars, "GitHub Stars")}
      </div>
    </Section>
  );
}
