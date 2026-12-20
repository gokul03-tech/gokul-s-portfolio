import { motion } from 'framer-motion';
import { ExternalLinkIcon, GitHubIcon } from '../ui/Icons';

interface Project {
    category: string;
    title: string;
    subtitle: string;
    image: string;
    description: string;
    features: string[];
    tech: string[];
    github: string;
    githubLabel: string;
    liveDemo?: string;
}

const projects: Project[] = [
    {
        category: 'Agentic Legal AI',
        title: 'LexOrch-KG',
        subtitle: 'Explainable Multi-Agent Legal AI Framework',
        image: '/project-legal.png',
        description:
            'Offline legal decision-support platform engineered with a 12-agent LangGraph workflow to analyze complex legal case files and generate structured 16-section analytical reports.',
        features: [
            '12-agent LangGraph workflow for structured 16-section legal reasoning',
            'Hybrid RAG combining dense retrieval (BGE-M3), BM25 lexical search, and FalkorDB graph retrieval',
            'Reciprocal Rank Fusion (RRF) with cross-encoder reranking for precision',
            'Trust-calibration linking generated claims directly to verbatim source excerpts',
        ],
        tech: ['Python', 'LangGraph', 'RAG', 'FastAPI', 'Qdrant', 'FalkorDB'],
        github: 'https://github.com/gokul03-tech/lex-org',
        githubLabel: 'View Code',
    },
    {
        category: 'Computer Vision & NLP',
        title: 'Tamil OCR',
        subtitle: 'AI-Powered Tamil Text Extraction',
        image: '/project-tamilocr.jpg',
        description:
            'End-to-end Tamil image-to-text recognition pipeline combining Tesseract OCR extraction with Sarvam AI post-processing for high-accuracy Tamil document digitization.',
        features: [
            'Automated image-to-text extraction pipeline built on Tesseract OCR',
            'Sarvam AI refinement via Tamil-to-English-to-Tamil round-trip translation',
            'Evaluated and validated across a dataset of 7,000 Tamil images',
        ],
        tech: ['Python', 'Tesseract OCR', 'Sarvam AI'],
        github: 'https://github.com/gokul03-tech/tamil_text_extraction',
        githubLabel: 'View Code',
    },
    {
        category: 'EdTech & Agent Orchestration',
        title: 'Multi-Agent AI Learning Platform',
        subtitle: 'Personalized Learning and Assessment',
        image: '/project-student.png',
        description:
            'Multi-agent AI learning system using LangGraph and LLMs to generate personalized skill assessments, adaptive study roadmaps, and interactive coding support.',
        features: [
            'Multi-agent orchestration with LangGraph, Ollama, and MCP',
            'FastAPI backend with PostgreSQL & ChromaDB for learner profiling and semantic retrieval',
            'AI-powered coding assistance, adaptive roadmaps, and Python code execution',
        ],
        tech: ['Python', 'LangGraph', 'FastAPI', 'Ollama', 'MCP', 'Docker', 'PostgreSQL', 'ChromaDB'],
        github: 'https://github.com/gokul03-tech?tab=repositories',
        githubLabel: 'GitHub Repos',
    },
    {
        category: 'Full-Stack AI E-Commerce',
        title: 'ArtisanConnect',
        subtitle: 'AI-Powered Artisan Marketplace',
        image: '/project-artisan.png',
        description:
            'Responsive e-commerce marketplace empowering local artisans with role-based storefronts, Gemini AI-generated marketing copy, and multilingual support.',
        features: [
            'Role-based artisan & buyer dashboards, product catalogs, and e-commerce workflows',
            'Gemini API generating SEO-optimized descriptions with customizable tone & platform',
            'Multilingual localization supporting more than 10 Indian languages',
        ],
        tech: ['React', 'FastAPI', 'Gemini API', 'Firebase'],
        github: 'https://github.com/gokul03-tech?tab=repositories',
        githubLabel: 'GitHub Repos',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 28 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5 },
    },
};

export default function Projects() {
    return (
        <section className="section" id="projects">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="section-subtitle">Projects</p>
                    <h2 className="section-title">
                        Featured <span>AI Engineering</span> Work
                    </h2>
                    <p className="section-lead">
                        End-to-end systems built across multi-agent orchestration, hybrid RAG,
                        OCR refinement, and full-stack AI applications.
                    </p>
                </motion.div>

                <motion.div
                    className="projects-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-40px' }}
                >
                    {projects.map((project) => (
                        <motion.article
                            className="project-card"
                            key={project.title}
                            variants={cardVariants}
                        >
                            <div className="project-image-wrapper">
                                <img
                                    src={project.image}
                                    alt={`${project.title} — ${project.subtitle}`}
                                    className="project-image"
                                    loading="lazy"
                                />
                            </div>

                            <div className="project-header">
                                <div>
                                    <div className="project-category">{project.category}</div>
                                    <h3 className="project-title">{project.title}</h3>
                                </div>
                            </div>

                            <p className="project-subtitle">{project.subtitle}</p>
                            <p className="project-desc">{project.description}</p>

                            <ul className="project-features" aria-label={`${project.title} key features`}>
                                {project.features.map((feature) => (
                                    <li key={feature}>{feature}</li>
                                ))}
                            </ul>

                            <div className="project-tech" aria-label="Technologies used">
                                {project.tech.map((tech) => (
                                    <span className="tech-badge" key={tech}>
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="project-links">
                                <a
                                    href={project.github}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link primary"
                                >
                                    <GitHubIcon size={16} />
                                    <span>{project.githubLabel}</span>
                                </a>
                                {project.liveDemo && (
                                    <a
                                        href={project.liveDemo}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="project-link"
                                    >
                                        <ExternalLinkIcon size={15} />
                                        <span>Live Demo</span>
                                    </a>
                                )}
                            </div>
                        </motion.article>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
