import { motion } from 'framer-motion';
import { BriefcaseIcon, CalendarIcon } from '../ui/Icons';

const experiences = [
    {
        company: 'Edify Techno Solutions',
        role: 'Data Science and Data Analysis Intern',
        period: 'Jun 2024 – Jul 2024',
        description:
            'Analyzed real-world datasets and built interactive dashboards using Python and Power BI to translate raw operational data into clear, actionable business insights.',
        responsibilities: [
            'Analyzed real-world datasets and built interactive dashboards using Python and Power BI',
            'Generated actionable insights to support data-driven business decisions',
            'Executed data cleaning, exploratory data analysis (EDA), and KPI reporting',
            'Structured recurring analytical views for stakeholder review and decision support',
        ],
    },
];

export default function Experience() {
    return (
        <section className="section" id="experience">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="section-subtitle">Experience</p>
                    <h2 className="section-title">
                        Professional <span>Timeline</span>
                    </h2>
                </motion.div>

                <div className="timeline">
                    {experiences.map((exp, index) => (
                        <motion.div
                            className="timeline-item"
                            key={exp.company}
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true, margin: '-60px' }}
                            transition={{ duration: 0.5, delay: index * 0.1 }}
                        >
                            <div className="timeline-dot" aria-hidden="true" />
                            <div className="timeline-content">
                                <div className="timeline-header">
                                    <div>
                                        <h3 className="timeline-company">{exp.company}</h3>
                                        <p className="timeline-role">
                                            <BriefcaseIcon
                                                size={15}
                                                style={{ verticalAlign: '-2px', marginRight: 6 }}
                                            />
                                            {exp.role}
                                        </p>
                                    </div>
                                    <span className="timeline-date">
                                        <CalendarIcon size={14} />
                                        <span>{exp.period}</span>
                                    </span>
                                </div>

                                <p className="timeline-desc">{exp.description}</p>

                                <div className="highlights-label">Responsibilities &amp; Impact</div>
                                <ul className="highlights-list">
                                    {exp.responsibilities.map((item) => (
                                        <li key={item}>{item}</li>
                                    ))}
                                </ul>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
