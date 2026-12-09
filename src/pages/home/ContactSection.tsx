import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { ContactForm } from "./ContactForm";
import { RobotDock } from "./RobotDock";

export function ContactSection() {
  const formEndpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();
  return (
    <section
      id="contact"
      className="portfolio-section contact-section"
      data-portfolio-section
      aria-labelledby="contact-title"
    >
      <div className="contact-copy reveal">
        <p className="portfolio-eyebrow">08 / Your move</p>
        <h2 id="contact-title" className="portfolio-heading">
          Let&apos;s make <em>something matter.</em>
        </h2>
        <p>
          Open to internships and full-time roles. The fastest way to reach me
          is email.
        </p>
        <a className="contact-email" href="mailto:pratheeksha2606@gmail.com">
          pratheeksha2606@gmail.com
          <ArrowUpRight size={19} aria-hidden="true" />
        </a>
        <div className="portfolio-actions">
          <a
            className="portfolio-button is-primary"
            href="mailto:pratheeksha2606@gmail.com"
          >
            Email me <Mail size={16} aria-hidden="true" />
          </a>
          <a
            className="portfolio-button"
            href="https://github.com/Pratheeksha26"
            target="_blank"
            rel="noreferrer noopener"
          >
            GitHub <Github size={16} aria-hidden="true" />
          </a>
          <a
            className="portfolio-button"
            href="https://www.linkedin.com/in/pratheeksha-89b02b259"
            target="_blank"
            rel="noreferrer noopener"
          >
            LinkedIn <Linkedin size={16} aria-hidden="true" />
          </a>
        </div>
        {formEndpoint && <ContactForm endpoint={formEndpoint} />}
      </div>
      <RobotDock className="dock-contact" />
    </section>
  );
}
