import { portfolioApi } from "../../getPortfolio";

export default async function getCountVisits() {
  try {
    const res = await fetch(
      portfolioApi("portfolio-visits"),
      { next: { revalidate: 600 } }
    );
    return res.json();
  } catch (error) {
    console.error("Error fetching portfolio visits:", error);
    return;
  }
}
