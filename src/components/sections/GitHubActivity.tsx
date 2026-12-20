import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLinkIcon, GitBranchIcon, GitHubIcon, StarIcon } from '../ui/Icons';

interface RepoItem {
    name: string;
    html_url: string;
    description: string | null;
    language: string | null;
    stargazers_count: number;
}

const fallbackRepos: RepoItem[] = [
    {
        name: 'lex-org',
        html_url: 'https://github.com/gokul03-tech/lex-org',
        description: 'Trust-calibrated 12-agent LangGraph legal advisory framework with hybrid RAG and FalkorDB.',
        language: 'Python',
        stargazers_count: 0,
    },
    {
        name: 'tamil_text_extraction',
        html_url: 'https://github.com/gokul03-tech/tamil_text_extraction',
        description: 'Tamil handwritten and printed image-to-text OCR pipeline with Sarvam AI refinement.',
        language: 'Python',
        stargazers_count: 0,
    },
    {
        name: 'code_review_agent',
        html_url: 'https://github.com/gokul03-tech/code_review_agent',
        description: 'Automated LLM-based code analysis and optimization feedback agent.',
        language: 'Python',
        stargazers_count: 0,
    },
    {
        name: 'MCP_chatbot',
        html_url: 'https://github.com/gokul03-tech/MCP_chatbot',
        description: 'Model Context Protocol (MCP) powered conversational tool-calling assistant.',
        language: 'Python',
        stargazers_count: 0,
    },
    {
        name: 'legaldocument_analysis',
        html_url: 'https://github.com/gokul03-tech/legaldocument_analysis',
        description: 'NLP & RAG document summarization and named-entity extraction for legal files.',
        language: 'Python',
        stargazers_count: 0,
    },
    {
        name: 'sign-language-detection',
        html_url: 'https://github.com/gokul03-tech/sign-language-detection',
        description: 'Real-time computer vision sign language recognition pipeline.',
        language: 'Python',
        stargazers_count: 0,
    },
];

const FEATURED_REPO_NAMES = new Set([
    'lex-org',
    'tamil_text_extraction',
    'code_review_agent',
    'MCP_chatbot',
    'legaldocument_analysis',
    'sign-language-detection',
]);

export default function GitHubActivity() {
    const [repos, setRepos] = useState<RepoItem[]>(fallbackRepos);
    const [totalRepos, setTotalRepos] = useState<number>(39);

    useEffect(() => {
        const loadGitHubData = async () => {
            try {
                const [userRes, reposRes] = await Promise.all([
                    fetch('https://api.github.com/users/gokul03-tech'),
                    fetch('https://api.github.com/users/gokul03-tech/repos?sort=updated&per_page=30'),
                ]);

                if (userRes.ok) {
                    const user = await userRes.json();
                    if (typeof user.public_repos === 'number' && user.public_repos > 0) {
                        setTotalRepos(user.public_repos);
                    }
                }

                if (reposRes.ok) {
                    const apiRepos: RepoItem[] = await reposRes.json();
                    if (Array.isArray(apiRepos) && apiRepos.length > 0) {
                        const filtered = apiRepos
                            .filter(
                                (r) =>
                                    r.name !== 'gokul03-tech' &&
                                    r.name !== 'gokul18062006' &&
                                    (FEATURED_REPO_NAMES.has(r.name) || Boolean(r.language))
                            )
                            .slice(0, 6);

                        if (filtered.length > 0) {
                            const fallbackMap = new Map(fallbackRepos.map((f) => [f.name, f.description]));
                            setRepos(
                                filtered.map((r) => ({
                                    ...r,
                                    description:
                                        r.description ||
                                        fallbackMap.get(r.name) ||
                                        'Open-source AI, ML, or software engineering repository.',
                                }))
                            );
                        }
                    }
                }
            } catch {
                // Use verified fallback repositories
            }
        };

        loadGitHubData();
    }, []);

    return (
        <section className="section" id="github">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="section-subtitle">Open Source</p>
                    <h2 className="section-title">
                        GitHub <span>Activity</span>
                    </h2>
                    <p className="section-lead">
                        Selected repositories across multi-agent systems, OCR, NLP, and applied ML.
                    </p>
                </motion.div>

                <div className="github-overview">
                    <div className="github-profile-info">
                        <div className="github-avatar-icon">
                            <GitHubIcon size={24} />
                        </div>
                        <div>
                            <div className="github-profile-name">github.com/gokul03-tech</div>
                            <div className="github-profile-sub">
                                {totalRepos} public repositories &bull; Python, TypeScript &amp; AI Systems
                            </div>
                        </div>
                    </div>

                    <a
                        href="https://github.com/gokul03-tech?tab=repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-outline"
                    >
                        <span>Explore All Repositories</span>
                        <ExternalLinkIcon size={16} />
                    </a>
                </div>

                <div className="github-repos-grid">
                    {repos.map((repo) => (
                        <a
                            key={repo.name}
                            href={repo.html_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="github-repo-card"
                        >
                            <div className="github-repo-header">
                                <span className="github-repo-name">
                                    <GitBranchIcon size={15} />
                                    <span>{repo.name}</span>
                                </span>
                                <ExternalLinkIcon size={14} style={{ color: 'var(--text-muted)' }} />
                            </div>

                            <p className="github-repo-desc">{repo.description}</p>

                            <div className="github-repo-meta">
                                {repo.language && (
                                    <span>
                                        <span className="github-lang-dot" />
                                        {repo.language}
                                    </span>
                                )}
                                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                                    <StarIcon size={14} />
                                    {repo.stargazers_count}
                                </span>
                            </div>
                        </a>
                    ))}
                </div>
            </div>
        </section>
    );
}
