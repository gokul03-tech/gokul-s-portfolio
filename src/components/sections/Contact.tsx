import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
    CheckCircleIcon,
    GitHubIcon,
    LinkedInIcon,
    MailIcon,
    PhoneIcon,
    SendIcon,
} from '../ui/Icons';

const contactLinks = [
    {
        icon: <MailIcon size={20} />,
        label: 'Email',
        value: 'gokulp1806official@gmail.com',
        href: 'mailto:gokulp1806official@gmail.com',
    },
    {
        icon: <PhoneIcon size={20} />,
        label: 'Phone',
        value: '+91 6382253529',
        href: 'tel:+916382253529',
    },
    {
        icon: <GitHubIcon size={20} />,
        label: 'GitHub',
        value: 'github.com/gokul03-tech',
        href: 'https://github.com/gokul03-tech',
    },
    {
        icon: <LinkedInIcon size={20} />,
        label: 'LinkedIn',
        value: 'linkedin.com/in/gokul-p-772850361',
        href: 'https://www.linkedin.com/in/gokul-p-772850361/',
    },
];

export default function Contact() {
    const formRef = useRef<HTMLFormElement>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
    const [errorDetail, setErrorDetail] = useState('');
    const [mailtoFallback, setMailtoFallback] = useState('mailto:gokulp1806official@gmail.com');

    const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        if (!formRef.current) return;

        const formData = new FormData(formRef.current);
        const senderName = String(formData.get('name') || '');
        const senderEmail = String(formData.get('email') || '');
        const senderMessage = String(formData.get('message') || '');
        const subject = encodeURIComponent(`Portfolio inquiry from ${senderName}`);
        const body = encodeURIComponent(`Name: ${senderName}\nEmail: ${senderEmail}\n\n${senderMessage}`);
        setMailtoFallback(`mailto:gokulp1806official@gmail.com?subject=${subject}&body=${body}`);

        setIsSubmitting(true);
        setSubmitStatus('idle');
        setErrorDetail('');

        const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
        const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
        const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

        if (!serviceId || !templateId || !publicKey) {
            setIsSubmitting(false);
            setSubmitStatus('error');
            setErrorDetail('Email service is not configured in environment variables');
            return;
        }

        emailjs
            .sendForm(serviceId, templateId, formRef.current, {
                publicKey,
            })
            .then(
                () => {
                    setIsSubmitting(false);
                    setSubmitStatus('success');
                    formRef.current?.reset();
                    setTimeout(() => setSubmitStatus('idle'), 5000);
                },
                (error: { status?: number; text?: string; message?: string }) => {
                    const reason = error?.text || error?.message || `HTTP ${error?.status ?? 'error'}`;
                    console.error('EmailJS failed:', error?.status, reason);
                    setIsSubmitting(false);
                    setSubmitStatus('error');
                    setErrorDetail(reason);
                }
            );
    };

    return (
        <section className="section" id="contact">
            <div className="container">
                <motion.div
                    className="section-header"
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: '-80px' }}
                    transition={{ duration: 0.5 }}
                >
                    <p className="section-subtitle">Contact</p>
                    <h2 className="section-title">
                        Let&apos;s <span>Connect</span>
                    </h2>
                    <p className="section-lead">
                        Open to AI/ML internships, full-time roles, and collaborative agentic AI projects.
                    </p>
                </motion.div>

                <div className="contact-grid">
                    <motion.div
                        className="contact-info"
                        initial={{ opacity: 0, x: -24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.5 }}
                    >
                        <p className="contact-info-text">
                            Whether you have an engineering opportunity, a project collaboration in
                            multi-agent systems or RAG, or want to connect about AI &amp; Machine
                            Learning, feel free to reach out directly.
                        </p>
                        {contactLinks.map((link) => (
                            <a
                                className="contact-link-item"
                                key={link.label}
                                href={link.href}
                                target={link.href.startsWith('http') ? '_blank' : undefined}
                                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                            >
                                <div className="contact-link-icon">{link.icon}</div>
                                <div>
                                    <div className="contact-link-label">{link.label}</div>
                                    <div className="contact-link-value">{link.value}</div>
                                </div>
                            </a>
                        ))}
                    </motion.div>

                    <motion.form
                        ref={formRef}
                        className="contact-form glass-card"
                        initial={{ opacity: 0, x: 24 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: '-60px' }}
                        transition={{ duration: 0.5 }}
                        onSubmit={sendEmail}
                    >
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className="form-input"
                                placeholder="Your name"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className="form-input"
                                placeholder="you@example.com"
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                className="form-textarea"
                                placeholder="Tell me about the role, project, or collaboration..."
                                required
                            />
                        </div>
                        <button
                            type="submit"
                            className="btn-primary"
                            style={{
                                width: '100%',
                                opacity: isSubmitting ? 0.75 : 1,
                                cursor: isSubmitting ? 'not-allowed' : 'pointer',
                                background:
                                    submitStatus === 'success'
                                        ? '#059669'
                                        : submitStatus === 'error'
                                            ? '#dc2626'
                                            : undefined,
                            }}
                            disabled={isSubmitting}
                        >
                            {isSubmitting ? (
                                <span>Sending...</span>
                            ) : submitStatus === 'success' ? (
                                <>
                                    <CheckCircleIcon size={17} />
                                    <span>Message Sent Successfully</span>
                                </>
                            ) : submitStatus === 'error' ? (
                                <span>Unable to Send Automatically</span>
                            ) : (
                                <>
                                    <SendIcon size={17} />
                                    <span>Send Message</span>
                                </>
                            )}
                        </button>
                        {submitStatus === 'error' && (
                            <p
                                style={{
                                    fontSize: '0.84rem',
                                    color: 'var(--text-secondary)',
                                    lineHeight: 1.5,
                                }}
                            >
                                Email service returned an error{errorDetail ? ` (${errorDetail})` : ''}. You can{' '}
                                <a
                                    href={mailtoFallback}
                                    style={{ color: 'var(--accent-primary)', fontWeight: 600 }}
                                >
                                    send directly via your email app
                                </a>
                                .
                            </p>
                        )}
                    </motion.form>
                </div>
            </div>
        </section>
    );
}
