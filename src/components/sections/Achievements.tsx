import { motion } from 'framer-motion';
import { AwardIcon, CalendarIcon, SparklesIcon } from '../ui/Icons';

interface Achievement {
    placement: string;
    category: string;
    title: string;
    organizer: string;
    date?: string;
    credentialId?: string;
    image?: string;
    imageContain?: boolean;
    description: string;
    highlights: string[];
}

const achievements: Achievement[] = [
    {
        placement: 'Top 100 Globally',
        category: 'Global Hackathon Shortlist',
        title: 'Google Gen AI Exchange Hackathon 2025 — Prototype Refinement Phase',
        organizer: 'Google Cloud & Hack2skill (H2S) • Team SparkWorks',
        date: 'Jan 2026',
        credentialId: '2025H2S08GH-P701795',
        image: '/achievement-genai-exchange.jpg',
        imageContain: true,
        description:
            'Shortlisted among the top 100 teams globally for the Prototype Refinement Phase under the problem statement "AI-Powered Marketplace Assistant for Local Artisans" (ArtisanConnect) with Team SparkWorks (Dickson E & Earnest S), earning $500 in Google Cloud credits to scale on Google Cloud and Gemini.',
        highlights: ['Top 100 Global Teams', '$500 Google Cloud Credits', 'Gemini & Google Cloud', 'Team SparkWorks'],
    },
    {
        placement: '2nd Prize Winner',
        category: 'GenAI Buildathon',
        title: 'GDG Karunya GenAI Workshop & Buildathon',
        organizer: 'Google Developer Group (GDG) On Campus, Karunya',
        date: 'Sep 2025',
        image: '/achievement-gdg.jpg',
        description:
            'Secured 2nd Prize in the Google Developer Group (GDG) On Campus Karunya GenAI Workshop & Buildathon, collaborating as a team to build and present an applied Generative AI solution.',
        highlights: ['Generative AI', 'Hackathon', 'Rapid Prototyping', 'GDG On Campus'],
    },
];

export default function Achievements() {
    return (
        <section className="section" id="achievements">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="section-subtitle">Achievements</p>
                    <h2 className="section-title">
                        Hackathons &amp; <span>Awards</span>
                    </h2>
                </motion.div>

                <div className="achievements-list">
                    {achievements.map((item) => (
                        <motion.article
                            key={item.title}
                            className={`achievement-card ${item.image ? '' : 'no-media'}`}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.5 }}
                        >
                            {item.image && (
                                <div
                                    className="achievement-media"
                                    style={item.imageContain ? { background: '#ffffff' } : undefined}
                                >
                                    <img
                                        src={item.image}
                                        alt={`${item.title} — ${item.placement}`}
                                        className="achievement-image"
                                        style={item.imageContain ? { objectFit: 'contain' } : undefined}
                                        loading="lazy"
                                    />
                                </div>
                            )}

                            <div className="achievement-body">
                                <div className="achievement-badges">
                                    <span className="achievement-prize-badge">
                                        {item.imageContain ? <SparklesIcon size={15} /> : <AwardIcon size={15} />}
                                        <span>{item.placement}</span>
                                    </span>
                                    {item.date && (
                                        <span className="timeline-date">
                                            <CalendarIcon size={14} />
                                            <span>{item.date}</span>
                                        </span>
                                    )}
                                </div>

                                <div className="project-category">{item.category}</div>
                                <h3 className="achievement-title">{item.title}</h3>
                                <p className="achievement-org">{item.organizer}</p>
                                {item.credentialId && (
                                    <p
                                        style={{
                                            fontFamily: 'var(--font-mono)',
                                            fontSize: '0.78rem',
                                            color: 'var(--text-muted)',
                                        }}
                                    >
                                        Certificate ID: {item.credentialId}
                                    </p>
                                )}
                                <p className="achievement-desc">{item.description}</p>

                                <div className="project-tech" style={{ marginBottom: 0 }}>
                                    {item.highlights.map((tag) => (
                                        <span className="tech-badge" key={tag}>
                                            {tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </div>
        </section>
    );
}
