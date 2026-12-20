import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    ArrowRightIcon,
    DownloadIcon,
    GitHubIcon,
    LinkedInIcon,
    MailIcon,
} from '../ui/Icons';

const specialties = [
    'Multi-Agent LLM Orchestration',
    'Production-Oriented RAG Pipelines',
    'FastAPI & Full-Stack AI Systems',
    'NLP, OCR & Applied Machine Learning',
];

export default function Hero() {
    const [roleIndex, setRoleIndex] = useState(0);
    const [displayText, setDisplayText] = useState('');
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        const currentRole = specialties[roleIndex];
        let timeout: ReturnType<typeof setTimeout>;

        if (!isDeleting && displayText === currentRole) {
            timeout = setTimeout(() => setIsDeleting(true), 2200);
        } else if (isDeleting && displayText === '') {
            timeout = setTimeout(() => {
                setIsDeleting(false);
                setRoleIndex((prev) => (prev + 1) % specialties.length);
            }, 150);
        } else {
            timeout = setTimeout(
                () => {
                    setDisplayText(
                        isDeleting
                            ? currentRole.substring(0, displayText.length - 1)
                            : currentRole.substring(0, displayText.length + 1)
                    );
                },
                isDeleting ? 35 : 65
            );
        }

        return () => clearTimeout(timeout);
    }, [displayText, isDeleting, roleIndex]);

    const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, selector: string) => {
        e.preventDefault();
        document.querySelector(selector)?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <section className="hero" id="hero">
            <div className="container">
                <div className="hero-layout">
                    <motion.div
                        className="hero-content"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.7 }}
                    >
                        <div className="hero-badge">
                            <span className="hero-badge-dot" />
                            <span>B.Tech AI &amp; Data Science • Class of 2027</span>
                        </div>

                        <h1 className="hero-name">Hi, I&apos;m Gokul P.</h1>

                        <p className="hero-title-line">
                            AI Engineer | Machine Learning | Agentic AI
                        </p>

                        <div className="hero-roles-live" aria-live="polite">
                            <span>&gt;</span>
                            <span>{displayText}</span>
                            <span className="typed-cursor">|</span>
                        </div>

                        <p className="hero-desc">
                            Building intelligent applications with LLMs, multi-agent systems,
                            RAG pipelines, and machine learning. Hands-on with LangGraph,
                            hybrid retrieval, MCP, Python, FastAPI, and vector databases.
                        </p>

                        <div className="hero-buttons">
                            <a
                                href="#projects"
                                className="btn-primary"
                                onClick={(e) => scrollToSection(e, '#projects')}
                            >
                                <span>View Projects</span>
                                <ArrowRightIcon size={17} />
                            </a>
                            <a
                                href="/resume.pdf"
                                className="btn-outline"
                                download="Gokul_P_Resume.pdf"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <DownloadIcon size={17} />
                                <span>Download Resume</span>
                            </a>
                            <a
                                href="#contact"
                                className="btn-outline"
                                onClick={(e) => scrollToSection(e, '#contact')}
                            >
                                <MailIcon size={17} />
                                <span>Contact Me</span>
                            </a>
                        </div>

                        <div className="hero-socials">
                            <a
                                href="https://github.com/gokul03-tech"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-pill"
                                aria-label="GitHub profile"
                            >
                                <GitHubIcon size={17} />
                                <span>GitHub</span>
                            </a>
                            <a
                                href="https://www.linkedin.com/in/gokul-p-772850361"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="social-pill"
                                aria-label="LinkedIn profile"
                            >
                                <LinkedInIcon size={17} />
                                <span>LinkedIn</span>
                            </a>
                            <a
                                href="mailto:gokulp1806official@gmail.com"
                                className="social-pill"
                                aria-label="Send email to gokulp1806official@gmail.com"
                            >
                                <MailIcon size={17} />
                                <span>gokulp1806official@gmail.com</span>
                            </a>
                        </div>
                    </motion.div>

                    <motion.div
                        className="hero-visual"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.7, delay: 0.15 }}
                    >
                        <div className="hero-photo-frame">
                            <div className="hero-photo-inner">
                                <img
                                    src="/profile.jpg"
                                    alt="Gokul P — AI Engineer"
                                    className="hero-photo"
                                />
                                <div className="hero-photo-caption">
                                    <div>
                                        <strong>Gokul P</strong>
                                        <span>AI &amp; Agentic Systems</span>
                                    </div>
                                    <span>Coimbatore, IN</span>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
