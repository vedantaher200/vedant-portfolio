import { useEffect, useState } from 'react';
import { ExternalLink, GitFork, RefreshCw, Star } from 'lucide-react';
import { PROFILE } from '../../data/profile';
import { fetchGitHubData, type GitHubFetchState } from '../../services/githubService';
import { GitHubIcon } from '../Icons/BrandIcons';

export function GitHubSection() {
  const [state, setState] = useState<GitHubFetchState>({ status: 'loading' });
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    fetchGitHubData(PROFILE.githubUsername, controller.signal)
      .then((result) => setState(result))
      .catch((err) => {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        setState({
          status: 'error',
          message: 'Unable to fetch public GitHub data.',
        });
      });

    return () => controller.abort();
  }, [reloadKey]);

  function handleRefresh() {
    setState({ status: 'loading' });
    setReloadKey((k) => k + 1);
  }

  return (
    <section id="github" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <GitHubIcon size={13} /> GitHub Integration
          </span>
          <h2 className="section-title">Open-Source Profile &amp; Public Repositories</h2>
          <p className="section-subtitle">
            Connected live to GitHub&apos;s unauthenticated public REST API for{' '}
            <code>@{PROFILE.githubUsername}</code> without any fabricated statistics or frontend
            tokens.
          </p>
        </div>

        <div className="glass-card github-header-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
            <div className="info-mini-icon" aria-hidden="true">
              <GitHubIcon size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem' }}>
                {state.status === 'loaded' && state.profile?.name
                  ? state.profile.name
                  : PROFILE.fullName}
              </h3>
              <p className="mono" style={{ fontSize: '0.84rem', color: 'var(--electric-blue)' }}>
                github.com/{PROFILE.githubUsername}
              </p>
              {state.status === 'loaded' && state.profile && (
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Public Repositories: {state.profile.public_repos} · Followers:{' '}
                  {state.profile.followers}
                </p>
              )}
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <button
              type="button"
              className="btn btn-ghost btn-sm"
              onClick={handleRefresh}
              disabled={state.status === 'loading'}
            >
              <RefreshCw size={14} />
              Refresh
            </button>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary btn-sm"
            >
              View GitHub Profile
              <ExternalLink size={14} />
            </a>
          </div>
        </div>

        {state.status === 'loading' && (
          <div className="glass-card" style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
            Loading public repositories from GitHub API...
          </div>
        )}

        {(state.status === 'not_found' ||
          state.status === 'rate_limited' ||
          state.status === 'error') && (
          <div className="glass-card" style={{ padding: '1.75rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <span className="badge badge-amber" style={{ width: 'fit-content' }}>
              Live API Notice
            </span>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{state.message}</p>
            <div>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Open {PROFILE.githubUrl}
                <ExternalLink size={14} />
              </a>
            </div>
          </div>
        )}

        {state.status === 'loaded' && state.repos.length === 0 && (
          <div className="glass-card" style={{ padding: '1.75rem', color: 'var(--text-secondary)' }}>
            No public repositories were returned for <code>@{PROFILE.githubUsername}</code> yet.
            Featured project case studies are documented in the Projects section above.
          </div>
        )}

        {state.status === 'loaded' && state.repos.length > 0 && (
          <div className="repos-grid">
            {state.repos.map((repo) => (
              <article key={repo.id} className="glass-card glass-card-interactive repo-card">
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                  <h4 style={{ fontSize: '1.08rem', wordBreak: 'break-word' }}>{repo.name}</h4>
                  {repo.language && <span className="badge badge-blue">{repo.language}</span>}
                </div>

                <p style={{ fontSize: '0.89rem', color: 'var(--text-secondary)', flex: 1 }}>
                  {repo.description ?? 'No repository description provided on GitHub.'}
                </p>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '0.75rem',
                    paddingTop: '0.6rem',
                    borderTop: '1px solid var(--border-subtle)',
                    fontSize: '0.82rem',
                    color: 'var(--text-muted)',
                  }}
                >
                  <div style={{ display: 'flex', gap: '0.85rem' }}>
                    <span className="career-meta-item">
                      <Star size={14} /> {repo.stargazers_count}
                    </span>
                    <span className="career-meta-item">
                      <GitFork size={14} /> {repo.forks_count}
                    </span>
                  </div>
                  <a
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--electric-blue)', display: 'inline-flex', alignItems: 'center', gap: '0.3rem', fontWeight: 600 }}
                  >
                    Code <ExternalLink size={13} />
                  </a>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
