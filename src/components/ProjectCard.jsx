export default function ProjectCard({
  number,
  date,
  title,
  description,
  highlights,
  tags,
  accuracy,
  githubUrl,
}) {
  return (
    <article className="project-card group relative flex h-full flex-col rounded-2xl border border-white/[0.07] bg-card p-6 sm:p-7">
      <span className="absolute right-5 top-5 rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
        {accuracy}
      </span>

      <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-accent">
        {number} / {date}
      </p>

      <h3 className="mt-4 max-w-[85%] font-serif text-[1.65rem] leading-tight text-text">{title}</h3>

      <p className="mt-4 text-sm leading-relaxed text-muted">{description}</p>

      <ul className="mt-6 space-y-2">
        {highlights.map((highlight) => (
          <li key={highlight} className="flex items-start gap-2 font-mono text-xs leading-relaxed text-text/90">
            <span className="mt-0.5 text-accent">→</span>
            <span>{highlight}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-white/15 px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.08em] text-muted"
          >
            {tag}
          </span>
        ))}
      </div>

      <a
        data-cursor-grow
        href={githubUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-8 inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-accent transition-colors hover:text-accent2"
      >
        View GitHub
        <span aria-hidden="true">↗</span>
      </a>
    </article>
  )
}
