import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCapIcon } from '../ui/Icons';

const education = [
    {
        degree: 'B.Tech in Artificial Intelligence and Data Science',
        school: 'Karunya Institute of Technology and Sciences, Tamil Nadu',
        period: 'Aug 2023 – May 2027',
        details: 'CGPA: 7.95',
    },
    {
        degree: 'Higher Secondary Certificate (HSC)',
        school: 'Brindhavan Matriculation Higher Secondary School, Tamil Nadu',
        period: 'Completed 2023',
        details: 'Score: 84%',
    },
];

const careerInterests = [
    'Multi-Agent Systems',
    'Production RAG Pipelines',
    'Applied Machine Learning',
    'NLP & Document Intelligence',
    'FastAPI Microservices',
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.12 },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
    const [count, setCount] = useState(0);
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-40px' });

    useEffect(() => {
        if (!isInView) return;

        let start = 0;
        const duration = 1200;
        const increment = Math.max(target / (duration / 16), 1);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                setCount(target);
                clearInterval(timer);
            } else {
                setCount(Math.floor(start));
            }
        }, 16);

        return () => clearInterval(timer);
    }, [isInView, target]);

    return (
        <div className="stat-number" ref={ref}>
            {count}{suffix}
        </div>
    );
}

export default function About() {
    const [repoCount, setRepoCount] = useState(39);

    useEffect(() => {
        const fetchRepoCount = async () => {
            try {
                const response = await fetch('https://api.github.com/users/gokul03-tech');
                if (response.ok) {
                    const user = await response.json();
                    if (typeof user.public_repos === 'number' && user.public_repos > 0) {
                        setRepoCount(user.public_repos);
                    }
                }
            } catch {
                // Keep verified fallback count
            }
        };

        fetchRepoCount();
    }, []);

    return (
        <section className="section" id="about">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="section-subtitle">About Me</p>
                    <h2 className="section-title">
                        Engineering <span>Intelligent</span> Systems
                    </h2>
                </motion.div>

                <div className="about-grid">
                    <motion.div
                        className="about-card about-text"
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-80px' }}
                        transition={{ duration: 0.5 }}
                    >
                        <p>
                            I&apos;m an <strong>AI &amp; Data Science undergraduate</strong> at Karunya
                            Institute of Technology and Sciences (graduating May 2027), focused on
                            architecting <strong>multi-agent LLM systems</strong> and{' '}
                            <strong>production-oriented RAG pipelines</strong>.
                        </p>
                        <p>
                            My work spans intelligent orchestration with LangGraph and MCP, hybrid
                            semantic-lexical-graph retrieval using Qdrant and FalkorDB, OCR &amp; NLP
                            pipelines, and FastAPI backends paired with clean React interfaces.
                        </p>

                        <div className="about-interests" aria-label="Career interests">
                            {careerInterests.map((interest) => (
                                <span className="tech-badge" key={interest}>
                                    {interest}
                                </span>
                            ))}
                        </div>

                        <div className="about-stats">
                            <div className="stat-item">
                                <AnimatedCounter target={repoCount} suffix="+" />
                                <div className="stat-label">Public Repos</div>
                            </div>
                            <div className="stat-item">
                                <AnimatedCounter target={4} suffix="" />
                                <div className="stat-label">Core AI Projects</div>
                            </div>
                            <div className="stat-item">
                                <AnimatedCounter target={4} suffix="" />
                                <div className="stat-label">Certifications</div>
                            </div>
                        </div>
                    </motion.div>

                    <motion.div
                        variants={containerVariants}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, margin: '-80px' }}
                    >
                        <h3 className="education-column-title">
                            <GraduationCapIcon size={22} style={{ color: 'var(--accent-primary)' }} />
                            <span>Education</span>
                        </h3>
                        <div className="education-list">
                            {education.map((edu) => (
                                <motion.div className="edu-item" key={edu.degree} variants={itemVariants}>
                                    <div className="edu-degree">{edu.degree}</div>
                                    <div className="edu-school">{edu.school}</div>
                                    <div className="edu-details">
                                        {edu.period} &bull; {edu.details}
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
