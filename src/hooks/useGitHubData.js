import { useState, useEffect } from 'react';

const CACHE_KEY = 'github_portfolio_cache_v1';
const CACHE_TTL_MS = 10 * 60 * 1000;

export function useGitHubData(username) {
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!username) return;
    let cancelled = false;

    async function load() {
      try {
        const cachedRaw = sessionStorage.getItem(CACHE_KEY);
        if (cachedRaw) {
          const cached = JSON.parse(cachedRaw);
          if (Date.now() - cached.timestamp < CACHE_TTL_MS) {
            if (!cancelled) {
              setProfile(cached.profile);
              setRepos(cached.repos);
              setLoading(false);
            }
            return;
          }
        }

        const [userRes, reposRes] = await Promise.all([
          fetch(`https://api.github.com/users/${username}`),
          fetch(`https://api.github.com/users/${username}/repos?sort=updated&per_page=6`),
        ]);

        if (!userRes.ok || !reposRes.ok) {
          throw new Error('GitHub API request failed');
        }

        const userData = await userRes.json();
        const reposData = await reposRes.json();
        const filteredRepos = Array.isArray(reposData)
          ? reposData.filter((r) => !r.fork).slice(0, 6)
          : [];

        sessionStorage.setItem(
          CACHE_KEY,
          JSON.stringify({
            timestamp: Date.now(),
            profile: userData,
            repos: filteredRepos,
          })
        );

        if (!cancelled) {
          setProfile(userData);
          setRepos(filteredRepos);
          setError(null);
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Unable to load GitHub data');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [username]);

  return { profile, repos, loading, error };
}
