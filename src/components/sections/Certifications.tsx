import { type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { AwardIcon, BrainIcon, CodeIcon, ExternalLinkIcon, ServerIcon } from '../ui/Icons';

interface Certification {
    icon: ReactNode;
    title: string;
    issuer: string;
    badge: string;
    verificationUrl?: string;
}

const certifications: Certification[] = [
    {
        icon: <AwardIcon size={20} />,
        title: 'Microsoft 365 Copilot and Agent Administration Fundamentals',
        issuer: 'Microsoft',
        badge: 'Microsoft Certified',
    },
    {
        icon: <CodeIcon size={20} />,
        title: 'Python Programming',
        issuer: 'Cisco',
        badge: 'Cisco Certified',
    },
    {
        icon: <BrainIcon size={20} />,
        title: 'Java Programming & Machine Learning',
        issuer: 'Infosys',
        badge: 'Infosys Certified',
    },
    {
        icon: <ServerIcon size={20} />,
        title: 'CI/CD Pipeline Builder & Web Services',
        issuer: 'Amazon Web Services (AWS)',
        badge: 'AWS',
    },
];

const containerVariants = {
    hidden: {},
    visible: {
        transition: { staggerChildren: 0.1 },
    },
};

const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.45 },
    },
};

export default function Certifications() {
    return (
        <section className="section" id="certifications">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="section-subtitle">Certifications</p>
                    <h2 className="section-title">
                        Professional <span>Credentials</span>
                    </h2>
                </motion.div>

                <motion.div
                    className="certs-grid"
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-40px' }}
                >
                    {certifications.map((cert) => (
                        <motion.div
                            className="cert-card"
                            key={cert.title}
                            variants={cardVariants}
                        >
                            <div className="cert-top">
                                <div className="cert-icon">{cert.icon}</div>
                                <span className="cert-issuer-badge">{cert.badge}</span>
                            </div>
                            <h3 className="cert-title">{cert.title}</h3>
                            <p className="cert-issuer">{cert.issuer}</p>
                            {cert.verificationUrl && (
                                <a
                                    href={cert.verificationUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="project-link"
                                    style={{ marginTop: 6, width: 'fit-content' }}
                                >
                                    <span>Verify Credential</span>
                                    <ExternalLinkIcon size={14} />
                                </a>
                            )}
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
