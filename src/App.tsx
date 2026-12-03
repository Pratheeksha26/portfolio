import type { ReactNode } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import { Toaster } from "sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { CommandPaletteProvider } from "@/components/ui/CommandPalette";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import Portfolio from "@/pages/Portfolio";
import ProjectCaseStudy from "@/pages/ProjectCaseStudy";
import NotFound from "@/pages/not-found";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Portfolio} />
      <Route path="/projects/:slug" component={ProjectCaseStudy} />
      <Route component={NotFound} />
    </Switch>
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
            <ScrollProgress />
            <Router />
            <Toaster theme="dark" position="bottom-right" />
          </CommandPaletteProvider>
        </SmoothScroll>
      </WouterRouter>
    </TooltipProvider>
  );
}

export default App;
