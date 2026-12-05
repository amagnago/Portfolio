import data from "../data/testimonials.json";
import { Reveal, SectionHeading } from "./ui";

type Scores = Record<string, number>;

const { questions, testimonials } = data as {
  questions: { id: string; label: string }[];
  testimonials: { name: string; company: string; relationship: string; quote: string; extra: string; scores: Scores }[];
};

const allScores = testimonials.flatMap((t) => Object.values(t.scores));
const overall = allScores.reduce((a, b) => a + b, 0) / allScores.length;
const perQuestion = questions.map((q) => {
  const vals = testimonials.map((t) => t.scores[q.id]).filter((v) => typeof v === "number");
  return { ...q, avg: vals.reduce((a, b) => a + b, 0) / vals.length };
});
const fmt = (n: number) => (Math.round(n * 10) / 10).toFixed(1);

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

const Stars = ({ value }: { value: number }) => (
  <span className="inline-flex gap-0.5" aria-label={`${fmt(value)} out of 5`}>
    {[0, 1, 2, 3, 4].map((i) => {
      const fill = Math.max(0, Math.min(1, value - i));
      return (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" aria-hidden>
          <defs>
            <linearGradient id={`star-${i}-${fill}`}>
              <stop offset={`${fill * 100}%`} stopColor="#fbbf24" />
              <stop offset={`${fill * 100}%`} stopColor="#3a3150" />
            </linearGradient>
          </defs>
          <path
            fill={`url(#star-${i}-${fill})`}
            d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z"
          />
        </svg>
      );
    })}
  </span>
);

const Testimonials = () => (
  <section id="feedback" className="py-24 md:py-32">
    <div className="container-site">
      <SectionHeading
        index="03"
        label="Client feedback"
        title="What people I've worked with say"
        intro="Answers from my client feedback form, shared with each client's permission. Project names are left out, as some are still private."
      />

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Score summary */}
        <Reveal className="lg:col-span-5">
          <div className="panel h-full p-6 md:p-8">
            <div className="flex items-end gap-4">
              <p className="font-display text-6xl font-bold leading-none text-ink">{fmt(overall)}</p>
              <div className="pb-1">
                <Stars value={overall} />
                <p className="mt-1 text-xs text-muted">
                  average of {allScores.length} ratings from {testimonials.length} clients
                </p>
              </div>
            </div>

            <ul className="mt-8 space-y-3.5">
              {perQuestion.map((q) => (
                <li key={q.id}>
                  <div className="flex items-baseline justify-between gap-3 text-sm">
                    <span className="text-muted">{q.label}</span>
                    <span className="font-mono text-xs text-ink">{fmt(q.avg)}</span>
                  </div>
                  <div className="mt-1.5 h-1 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-accent-dark to-accent-soft"
                      style={{ width: `${(q.avg / 5) * 100}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        {/* Quotes */}
        <div className="flex flex-col gap-4 lg:col-span-7">
          {testimonials.map((t, i) => {
            const vals = Object.values(t.scores);
            const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
            return (
              <Reveal key={t.name} delay={i * 0.08}>
                <figure className="panel relative p-6 md:p-7">
                  <span
                    className="pointer-events-none absolute right-6 top-2 font-display text-7xl leading-none text-accent/15"
                    aria-hidden
                  >
                    ”
                  </span>
                  <p className="font-mono text-[11px] uppercase tracking-widest text-dim">What they value most</p>
                  <blockquote className="mt-2 font-display text-xl font-medium leading-snug text-ink md:text-2xl">
                    “{t.quote}”
                  </blockquote>
                  {t.extra && <p className="mt-2 text-sm italic text-accent-soft">“{t.extra}”</p>}
                  <figcaption className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                    <div className="flex items-center gap-3">
                      <span className="grid h-10 w-10 place-items-center rounded-full bg-accent/15 font-display text-sm font-semibold text-accent-soft">
                        {initials(t.name)}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-ink">{t.name}</p>
                        <p className="text-xs text-muted">
                          {t.company} · {t.relationship}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Stars value={avg} />
                      <span className="font-mono text-xs text-muted">{fmt(avg)}</span>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default Testimonials;
