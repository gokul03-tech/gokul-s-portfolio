import { GitHubIcon, LinkedInIcon, MailIcon } from '../ui/Icons';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer-content">
                <p className="footer-text">
                    &copy; {currentYear} Gokul P. Built with React, TypeScript &amp; Three.js.
                </p>
                <div className="footer-socials">
                    <a
                        href="https://github.com/gokul03-tech"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-social-link"
                        aria-label="GitHub"
                    >
                        <GitHubIcon size={18} />
                    </a>
                    <a
                        href="https://www.linkedin.com/in/gokul-p-772850361/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="footer-social-link"
                        aria-label="LinkedIn"
                    >
                        <LinkedInIcon size={18} />
                    </a>
                    <a
                        href="mailto:gokulp1806official@gmail.com"
                        className="footer-social-link"
                        aria-label="Email"
                    >
                        <MailIcon size={18} />
                    </a>
                </div>
            </div>
        </footer>
    );
}
