import { Link } from "wouter";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col font-sans selection:bg-primary/30 selection:text-foreground">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[70] focus:px-4 focus:py-2 focus:rounded-full focus:bg-primary focus:text-primary-foreground focus:text-sm focus:font-medium"
      >
        Skip to content
      </a>
      <Navbar />
      <main
        id="main-content"
        className="flex-1 flex items-center justify-center px-4 py-32"
      >
        <div className="surface p-8 md:p-12 max-w-md w-full text-center">
          <p className="type-eyebrow mb-3">404</p>
          <h1 className="type-h2 text-foreground mb-3">Page not found</h1>
          <p className="type-small mb-8">
            The page you&apos;re looking for doesn&apos;t exist or has been moved.
          </p>
          <Link href="/">
            <Button size="lg" className="gap-2">
              <ArrowLeft size={16} />
              Back to home
            </Button>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
