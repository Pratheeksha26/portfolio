import { lazy, Suspense, type ReactNode } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import { Analytics } from "@vercel/analytics/react";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CommandPaletteProvider } from "@/components/ui/CommandPalette";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { ScrollRestoration } from "@/components/ScrollRestoration";
import Portfolio from "@/pages/Portfolio";

const ProjectCaseStudy = lazy(() => import("@/pages/ProjectCaseStudy"));
const NotFound = lazy(() => import("@/pages/not-found"));

function Router() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-background" />}>
      <Switch>
        <Route path="/" component={Portfolio} />
        <Route path="/projects/:slug" component={ProjectCaseStudy} />
        <Route component={NotFound} />
      </Switch>
    </Suspense>
  );
}

function SmoothScroll({ children }: { children: ReactNode }) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return (
    <ReactLenis root options={{ duration: 1.05, smoothWheel: true }}>
      {children}
    </ReactLenis>
  );
}

function App() {
  return (
    <TooltipProvider>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <SmoothScroll>
          <CommandPaletteProvider>
            <ScrollRestoration />
            <ScrollProgress />
            <Router />
            <Toaster theme="dark" position="bottom-right" />
            {/* TODO(pratheeksha): Enable Web Analytics in your Vercel project dashboard */}
            <Analytics />
          </CommandPaletteProvider>
        </SmoothScroll>
      </WouterRouter>
    </TooltipProvider>
  );
}

export default App;
