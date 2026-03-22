export default function ProjectCard({
  number,
  date,
  title,
  description,
  image,
  highlights,
  tags,
  accuracy,
  githubUrl,
}) {
  return (
    <article className="project-card group relative flex h-full min-h-[700px] flex-col overflow-hidden rounded-2xl border border-white/[0.07] bg-card transition hover:border-white/20">
      {/* Project Image - Fixed Height */}
      <div className="relative h-[220px] w-full flex-shrink-0 overflow-hidden bg-slate-950">
        <img
          src={image}
          alt={title}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
          onError={(e) => {
            e.currentTarget.src = '/project-images/behavioral-auth.jpg'
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent" />
      </div>

      {/* Content - Flex Grow */}
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <span className="inline-block w-fit rounded-full border border-accent/40 bg-accent/10 px-3 py-1 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-accent">
          {accuracy}
        </span>

        <p className="mt-3 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-accent">
          {number} / {date}
        </p>

        <h3 className="mt-3 font-serif text-[1.35rem] leading-tight text-text">{title}</h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>

        <ul className="mt-4 space-y-1.5">
          {highlights.slice(0, 2).map((highlight) => (
            <li key={highlight} className="flex items-start gap-2 font-mono text-xs leading-relaxed text-text/90">
              <span className="mt-0.5 flex-shrink-0 text-accent">→</span>
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-white/15 px-2.5 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.08em] text-muted"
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
          className="mt-5 inline-flex w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.12em] text-accent transition-colors hover:text-accent2"
        >
          View GitHub
          <span aria-hidden="true">↗</span>
        </a>
      </div>
    </article>
  )
}
