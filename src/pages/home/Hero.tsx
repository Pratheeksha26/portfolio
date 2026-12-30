import {
  ArrowDown,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import {
  toggleRobotBreakApart,
  triggerRobotSpin,
  triggerRobotWave,
} from "@/lib/stageState";
import { RobotDock } from "./RobotDock";

function SparkleCluster({ className }: { className: string }) {
  return (
    <svg
      className={`hero-sparkle ${className}`}
      viewBox="0 0 64 64"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 6C25.2 19 29 22.8 42 24C29 25.2 25.2 29 24 42C22.8 29 19 25.2 6 24C19 22.8 22.8 19 24 6Z" />
      <path d="M49 34C49.6 40.5 51.5 42.4 58 43C51.5 43.6 49.6 45.5 49 52C48.4 45.5 46.5 43.6 40 43C46.5 42.4 48.4 40.5 49 34Z" />
    </svg>
  );
}

export function Hero({
  headline,
  robotBroken,
}: {
  headline: string;
  robotBroken: boolean;
}) {
  return (
    <section
      id="home"
      className="portfolio-section portfolio-hero hero-scrapbook"
      data-portfolio-section
      aria-labelledby="hero-title"
    >
      <div className="hero-scrapbook-backdrop" aria-hidden="true" />
      <div className="hero-paper-stage reveal">
        <SparkleCluster className="hero-sparkle-tl" />
        <SparkleCluster className="hero-sparkle-br" />
        <div className="portfolio-copy hero-paper-copy">
          <p className="portfolio-kicker">
            <span className="status-dot" />
            AI / ML engineer · Mangalore, India
          </p>
          <p className="portfolio-intro">Hi, I&apos;m</p>
          <h1 id="hero-title" className="portfolio-display">
            Pratheeksha<span className="display-period">.</span>
          </h1>
          <h2 className="portfolio-rotator">
            I build <em>{headline}</em>
          </h2>
          <p className="portfolio-lead">
            AI/ML engineer and MCA student turning machine learning models into
            useful, human-centered software.
          </p>
          <p className="portfolio-open">
            Open to internships and full-time roles
          </p>
          <div className="portfolio-actions">
            <a className="portfolio-button is-primary" href="#projects">
              Explore my work <ArrowDown size={16} aria-hidden="true" />
            </a>
            <button
              type="button"
              className="portfolio-button"
              onClick={triggerRobotWave}
            >
              <Sparkles size={16} aria-hidden="true" /> Say hello
            </button>
            <button
              type="button"
              className="portfolio-button portfolio-action-quiet"
              onClick={triggerRobotSpin}
            >
              Spin the robot
            </button>
            <button
              type="button"
              className="portfolio-button portfolio-action-quiet"
              aria-pressed={robotBroken}
              onClick={toggleRobotBreakApart}
            >
              {robotBroken ? "Put it back together" : "Break apart"}
            </button>
          </div>
          <div className="portfolio-socials">
            <a
              href="https://github.com/Pratheeksha26"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
            >
              <Github size={17} />
            </a>
            <a
              href="https://www.linkedin.com/in/pratheeksha-89b02b259"
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
            >
              <Linkedin size={17} />
            </a>
            <a href="mailto:pratheeksha2606@gmail.com" aria-label="Email">
              <Mail size={17} />
            </a>
            <span className="portfolio-location">
              <MapPin size={14} aria-hidden="true" /> Mangalore, India
            </span>
          </div>
        </div>
      </div>
      <RobotDock className="dock-hero" />
      <a className="scroll-cue" href="#about" aria-label="Scroll to explore">
        <span>Scroll to explore</span>
        <ArrowDown size={15} aria-hidden="true" />
      </a>
    </section>
  );
}
