type GithubUserResponse = {
  followers?: number;
};

type GithubRepoResponse = {
  stargazers_count?: number;
};

type GithubStats = {
  followers: number;
  stars: number;
};

export default async function getGithubStats(profileUrl: string | null): Promise<GithubStats | null> {
  if (!profileUrl) return null;

  let username: string;
  try {
    const url = new URL(profileUrl);
    const match = /^\/([a-z\d](?:[a-z\d-]{0,38}))\/?$/i.exec(url.pathname);
    if (url.hostname !== "github.com" || !match) return null;
    username = match[1];
  } catch {
    return null;
  }

  const userUrl = "https://api.github.com/users/" + username;
  const reposUrl = userUrl + "/repos";
  try {
    const userRes = await fetch(userUrl, { next: { revalidate: 3600 } });
    if (!userRes.ok) {
      return null;
    }

    const userData = (await userRes.json()) as GithubUserResponse;
    const followers = Number(userData?.followers ?? 0);

    let stars = 0;
    let page = 1;
    let hasMore = true;

    while (hasMore && page <= 10) {
      const reposRes = await fetch(`${reposUrl}?per_page=100&page=${page}`, {
        next: { revalidate: 3600 },
      });

      if (!reposRes.ok) {
        break;
      }

      const repos = (await reposRes.json()) as GithubRepoResponse[];
      if (!Array.isArray(repos) || repos.length === 0) {
        hasMore = false;
        continue;
      }

      stars += repos.reduce((total, repo) => {
        const repoStars = Number(repo?.stargazers_count ?? 0);
        return total + (Number.isFinite(repoStars) ? repoStars : 0);
      }, 0);

      page += 1;
    }

    return {
      followers: Number.isFinite(followers) ? followers : 0,
      stars: Number.isFinite(stars) ? stars : 0,
    };
  } catch (error) {
    console.error("Error fetching GitHub stats:", error);
    return null;
  }
}
