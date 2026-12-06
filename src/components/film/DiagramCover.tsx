import { PROJECT_INFO } from "@/data/projectinfo";

export function DiagramCover({ slug, title, tags }: { slug: string; title: string; tags: string[] }) {
  const diagram = PROJECT_INFO[slug]?.architecture?.diagram;
  return (
    <div className="relative flex h-full min-h-[260px] items-center justify-center overflow-hidden rounded-[1.5rem] border border-border/70 bg-card/70 p-5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,hsl(var(--primary)/0.12),transparent_55%)]" />
      {diagram ? (
        <img src={diagram} alt={`${title} architecture diagram`} className="relative z-10 h-[78%] w-[88%] object-contain" />
      ) : (
        <div className="relative z-10 grid h-full w-full place-items-center border border-dashed border-border text-sm text-muted-foreground">
          Architecture
        </div>
      )}
      <div className="absolute bottom-3 left-3 right-3 z-20 flex flex-wrap gap-1.5">
        {tags.slice(0, 4).map((tag) => (
          <span key={tag} className="rounded-full border border-border bg-background/85 px-2 py-1 text-[10px] text-foreground/85">{tag}</span>
        ))}
      </div>
    </div>
  );
}
