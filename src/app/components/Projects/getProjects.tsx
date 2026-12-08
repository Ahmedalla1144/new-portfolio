import { portfolioApi } from "../../getPortfolio";

export default async function getProjects(): Promise<Project[]> {
  const res = await fetch(
    portfolioApi("projects"),
    { next: { revalidate: 10 } }
  );
  if (!res.ok) {
    throw new Error("Failed to fetch projects");
  }
  const projects: Project[] | { data: Project[] } = await res.json();
  return Array.isArray(projects) ? projects : projects.data;
}
