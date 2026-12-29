import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-center sm:text-left">
          <span className="font-medium text-foreground">Pratheeksha</span>
          <span aria-hidden="true">·</span>
          <span>© {new Date().getFullYear()}</span>
          <span aria-hidden="true">·</span>
          <span>Built with React, Tailwind, and three.js</span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href="https://github.com/Pratheeksha26"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary transition-colors"
          >
            <Github size={17} />
          </a>
          <a
            href="https://www.linkedin.com/in/pratheeksha-89b02b259"
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary transition-colors"
          >
            <Linkedin size={17} />
          </a>
          <a
            href="mailto:pratheeksha2606@gmail.com"
            aria-label="Email"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full text-muted-foreground hover:text-primary transition-colors"
          >
            <Mail size={17} />
          </a>
        </div>
      </div>
    </footer>
  );
}
