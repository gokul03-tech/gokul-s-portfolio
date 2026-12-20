import { useState, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    BrainIcon,
    CodeIcon,
    CpuIcon,
    DatabaseIcon,
    ServerIcon,
    SparklesIcon,
    TerminalIcon,
} from '../ui/Icons';

interface SkillCategory {
    title: string;
    icon: ReactNode;
    skills: string[];
}

const skillCategories: SkillCategory[] = [
    {
        title: 'Programming',
        icon: <CodeIcon size={20} />,
        skills: ['Python', 'SQL', 'Java'],
    },
    {
        title: 'Machine Learning',
        icon: <CpuIcon size={20} />,
        skills: ['Scikit-learn', 'Regression', 'Classification', 'EDA'],
    },
    {
        title: 'Deep Learning',
        icon: <BrainIcon size={20} />,
        skills: ['CNN', 'ANN', 'NLP', 'Transformers'],
    },
    {
        title: 'Generative AI',
        icon: <SparklesIcon size={20} />,
        skills: ['LLMs', 'RAG', 'LangChain', 'LangGraph', 'MCP'],
    },
    {
        title: 'Backend & Web',
        icon: <ServerIcon size={20} />,
        skills: ['FastAPI', 'REST APIs', 'React.js', 'Vite', 'Tailwind CSS'],
    },
    {
        title: 'Databases',
        icon: <DatabaseIcon size={20} />,
        skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Qdrant', 'ChromaDB', 'Firebase'],
    },
    {
        title: 'Tools & Platforms',
        icon: <TerminalIcon size={20} />,
        skills: ['Git', 'Docker', 'AWS', 'Postman', 'Ollama', 'Tesseract OCR', 'FalkorDB', 'Render'],
    },
];

const filterTabs = ['All', ...skillCategories.map((c) => c.title)];

export default function Skills() {
    const [activeFilter, setActiveFilter] = useState('All');

    const filteredCategories =
        activeFilter === 'All'
            ? skillCategories
            : skillCategories.filter((c) => c.title === activeFilter);

    return (
        <section className="section" id="skills">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="section-subtitle">Technical Skills</p>
                    <h2 className="section-title">
                        Structured <span>Tech Stack</span>
                    </h2>
                    <p className="section-lead">
                        Core languages, ML/DL foundations, generative AI frameworks, and production tooling.
                    </p>
                </motion.div>

                <div className="skill-filter-tabs" role="tablist" aria-label="Skill categories">
                    {filterTabs.map((tab) => (
                        <button
                            type="button"
                            key={tab}
                            role="tab"
                            aria-selected={activeFilter === tab}
                            className={`skill-filter-tab ${activeFilter === tab ? 'active' : ''}`}
                            onClick={() => setActiveFilter(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                <div className="skills-grid">
                    <AnimatePresence mode="popLayout">
                        {filteredCategories.map((category) => (
                            <motion.div
                                className="skill-category"
                                key={category.title}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.96 }}
                                transition={{ duration: 0.3 }}
                                layout
                            >
                                <div className="skill-category-header">
                                    <div className="skill-category-icon">{category.icon}</div>
                                    <h3 className="skill-category-title">{category.title}</h3>
                                </div>
                                <div className="skill-items">
                                    {category.skills.map((skill) => (
                                        <span className="skill-pill" key={skill}>
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
}
