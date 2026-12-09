import {
  Suspense,
  useEffect,
  useRef,
  useState,
  type ReactNode,
  type RefObject,
} from "react";

function SectionPlaceholder({
  id,
  label,
  sectionRef,
  busy = false,
}: {
  id: string;
  label: string;
  sectionRef?: RefObject<HTMLElement | null>;
  busy?: boolean;
}) {
  return (
    <section
      ref={sectionRef}
      id={id}
      className="portfolio-section"
      data-portfolio-section
      aria-label={label}
      aria-busy={busy || undefined}
      style={{ minHeight: "78svh" }}
    />
  );
}

export function DeferredSection({
  id,
  label,
  children,
  eager = false,
}: {
  id: string;
  label: string;
  children: ReactNode;
  eager?: boolean;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [shouldLoad, setShouldLoad] = useState(false);

  useEffect(() => {
    if (eager) {
      setShouldLoad(true);
      return;
    }

    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setShouldLoad(true);
        observer.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [eager]);

  if (!shouldLoad) {
    return <SectionPlaceholder id={id} label={label} sectionRef={sectionRef} />;
  }

  return (
    <Suspense
      fallback={<SectionPlaceholder id={id} label={label} busy />}
    >
      {children}
    </Suspense>
  );
}
