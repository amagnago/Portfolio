import { asset, profile, skillGroups } from "../lib/content";
import { Reveal, SectionHeading } from "./ui";

const About = () => (
  <section id="about" className="border-y border-line bg-surface/40 py-24 md:py-32">
    <div className="container-site">
      <SectionHeading index="05" label="About" title="Code that feels good to play" />

      <div className="grid gap-12 lg:grid-cols-12">
        <Reveal className="lg:col-span-4">
          <div className="relative mx-auto max-w-sm">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-accent/40 to-transparent blur-2xl" aria-hidden />
            <img
              src={asset(profile.photo)}
              alt={`Portrait of ${profile.fullName}`}
              loading="lazy"
              className="relative aspect-square w-full rounded-2xl border border-line object-cover"
            />
            <div className="relative -mt-8 mx-4 rounded-xl border border-line bg-surface-2/90 px-4 py-3 backdrop-blur">
              <p className="font-display font-semibold text-ink">{profile.fullName}</p>
              <p className="text-xs text-muted">
                aka <span className="text-accent-soft">{profile.handle}</span> · {profile.location}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="lg:col-span-8">
          <Reveal className="space-y-5 text-base leading-relaxed text-muted md:text-lg">
            {profile.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </Reveal>

          <Reveal delay={0.1}>
            <dl className="mt-10 grid grid-cols-3 gap-4 border-y border-line py-6">
              {profile.stats.map((s) => (
                <div key={s.label} className="flex flex-col">
                  <dt className="order-2 mt-1 text-xs text-muted md:text-sm">{s.label}</dt>
                  <dd className="order-1 font-display text-3xl font-bold text-ink md:text-4xl">{s.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal delay={0.15}>
            <h3 className="mt-10 font-mono text-xs uppercase tracking-widest text-dim">Toolkit</h3>
            <div className="mt-5 grid gap-6 sm:grid-cols-2">
              {skillGroups.map((g) => (
                <div key={g.title}>
                  <p className="mb-2.5 text-sm font-semibold text-ink">{g.title}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {g.items.map((s) => (
                      <span key={s} className="chip">
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-8 text-sm text-dim">Languages: {profile.languages.join(" · ")}</p>
          </Reveal>
        </div>
      </div>
    </div>
  </section>
);

export default About;
