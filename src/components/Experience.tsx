import { education, experience } from "../lib/content";
import { Reveal, SectionHeading } from "./ui";

const Experience = () => (
  <section id="experience" className="border-y border-line bg-surface/40 py-24 md:py-32">
    <div className="container-site">
      <SectionHeading
        index="02"
        label="Experience"
        title="Where I've shipped work"
        intro="Studio and freelance work for indie teams, mostly remote, mostly Unity."
      />

      <div className="grid gap-12 lg:grid-cols-12">
        <ol className="relative lg:col-span-8">
          <span className="absolute bottom-2 left-[7px] top-2 w-px bg-gradient-to-b from-accent via-line to-transparent" aria-hidden />
          {experience.map((job, i) => (
            <li key={`${job.company}-${job.period}`} className="relative pb-10 pl-10 last:pb-0">
              <span
                className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 ${
                  job.period.includes("Present") ? "border-accent bg-accent/30" : "border-line bg-bg"
                }`}
                aria-hidden
              />
              <Reveal delay={i * 0.04}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold text-ink">
                    {job.role} <span className="text-muted">· {job.company}</span>
                  </h3>
                  <p className="font-mono text-xs text-dim">
                    {job.period} · {job.type}
                  </p>
                </div>
                <p className="mt-2 text-sm text-muted">{job.summary}</p>
                {job.points.length > 0 && (
                  <ul className="mt-3 space-y-1.5 text-sm text-muted">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent/70" />
                        {p}
                      </li>
                    ))}
                  </ul>
                )}
              </Reveal>
            </li>
          ))}
        </ol>

        <Reveal className="lg:col-span-4">
          <div className="panel p-6 lg:sticky lg:top-24">
            <h3 className="font-mono text-xs uppercase tracking-widest text-dim">Education</h3>
            <ul className="mt-4 space-y-5">
              {education.map((e) => (
                <li key={e.title}>
                  <p className="font-semibold text-ink">{e.title}</p>
                  <p className="mt-0.5 text-xs text-accent-soft">{e.place}</p>
                  <p className="mt-2 text-sm text-muted">{e.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </div>
  </section>
);

export default Experience;
