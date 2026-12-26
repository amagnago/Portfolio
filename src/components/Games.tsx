import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { asset, games, type Game } from "../lib/content";
import { ArrowIcon, CloseIcon, ExternalIcon, ItchIcon, GithubIcon, PlayIcon } from "./Icons";
import { Reveal, SectionHeading } from "./ui";

/** A muted looping clip that only downloads and plays while it's on screen. */
const InViewVideo = ({
  src,
  poster,
  className,
  preload = "none",
}: {
  src: string;
  poster?: string;
  className?: string;
  preload?: "none" | "metadata";
}) => {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.35 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);
  return (
    <video
      ref={ref}
      className={className}
      src={asset(src)}
      poster={poster ? asset(poster) : undefined}
      muted
      loop
      playsInline
      preload={preload}
    />
  );
};

const statusStyle = (status: string) =>
  status.toLowerCase().includes("released")
    ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-300"
    : "border-amber-300/30 bg-amber-300/10 text-amber-200";

const GameRow = ({ game, index, onOpen }: { game: Game; index: number; onOpen: () => void }) => {
  const flip = index % 2 === 1;
  return (
    <Reveal>
      <article className="group grid items-center gap-6 md:grid-cols-12 md:gap-10">
        <button
          onClick={onOpen}
          className={`relative aspect-video overflow-hidden rounded-2xl border border-line bg-surface text-left md:col-span-7 ${
            flip ? "md:order-2" : ""
          }`}
          aria-label={`Open ${game.title} details`}
        >
          {game.coverStyle === "art" ? (
            <>
              {game.coverFit === "contain" && (
                <img
                  src={asset(game.cover)}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full scale-110 object-cover opacity-60 blur-xl"
                />
              )}
              <img
                src={asset(game.cover)}
                alt=""
                loading="lazy"
                className={`absolute inset-0 h-full w-full ${
                  game.coverFit === "contain" ? "object-contain" : "object-cover object-top"
                }`}
              />
              {game.videos[0] && (
                <InViewVideo
                  src={game.videos[0]}
                  poster={game.cover}
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100 [@media(hover:none)]:opacity-100"
                />
              )}
              {!game.videos[0] && game.screenshots?.[0] && (
                <img
                  src={asset(game.screenshots[0])}
                  alt=""
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
              )}
            </>
          ) : (
            game.videos[0] && (
              <InViewVideo
                src={game.videos[0]}
                preload="metadata"
                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            )
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-bg/70 via-transparent to-transparent" />
          {game.coverStyle === "logo" && (
            <img
              src={asset(game.cover)}
              alt=""
              loading="lazy"
              className="absolute right-4 top-4 h-16 w-auto max-w-[35%] object-contain drop-shadow-[0_4px_16px_rgba(0,0,0,0.8)] md:h-24"
            />
          )}
          {game.videos.length > 0 && (
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full bg-black/60 px-3 py-1.5 text-xs font-medium text-white backdrop-blur">
              <PlayIcon width={12} height={12} /> {game.videos.length} gameplay clip{game.videos.length === 1 ? "" : "s"}
            </span>
          )}
          <span className="absolute inset-0 rounded-2xl ring-1 ring-inset ring-transparent transition group-hover:ring-accent/50" />
        </button>

        <div className={`md:col-span-5 ${flip ? "md:order-1" : ""}`}>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            <span className="font-mono text-xs text-dim">{String(index + 1).padStart(2, "0")}</span>
            <span className={`rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusStyle(game.status)}`}>
              {game.status}
            </span>
            <span className="text-xs text-dim">{game.genre}</span>
          </div>
          <h3 className="text-3xl font-bold text-ink md:text-4xl">{game.title}</h3>
          <p className="mt-3 text-muted">{game.tagline}</p>
          <p className="mt-4 text-sm font-medium text-accent-soft">{game.role}</p>
          <ul className="mt-4 space-y-2 text-sm text-muted">
            {game.highlights.slice(0, 2).map((h) => (
              <li key={h} className="flex gap-2.5">
                <span className="mt-2 h-1 w-1 flex-none rounded-full bg-accent" />
                {h}
              </li>
            ))}
          </ul>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {game.technologies.map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={onOpen} className="btn-ghost">
              {game.videos.length > 0 ? "Details & gameplay" : "Details"} <ArrowIcon width={16} height={16} />
            </button>
            {game.links.itch && (
              <a href={game.links.itch} target="_blank" rel="noopener noreferrer" className="btn-primary">
                <ItchIcon width={16} height={16} /> Play on itch.io
              </a>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
};

const GameModal = ({ game, onClose }: { game: Game; onClose: () => void }) => {
  const media = [
    ...game.videos.map((src, i) => ({ src, video: true, label: `Clip ${i + 1}` })),
    ...(game.screenshots ?? []).map((src, i) => ({ src, video: false, label: `Screenshot ${i + 1}` })),
  ];
  if (media.length === 0) media.push({ src: game.cover, video: false, label: "Cover" });
  const [current, setCurrent] = useState(0);
  const shown = media[current];
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const links = [
    game.links.itch && { href: game.links.itch, label: "Play on itch.io", icon: <ItchIcon width={16} height={16} /> },
    game.links.steam && { href: game.links.steam, label: "Steam page", icon: <ExternalIcon width={16} height={16} /> },
    game.links.trailer && { href: game.links.trailer, label: "Watch trailer", icon: <PlayIcon width={16} height={16} /> },
    game.links.github && { href: game.links.github, label: "Source code", icon: <GithubIcon width={16} height={16} /> },
  ].filter(Boolean) as { href: string; label: string; icon: ReactNode }[];

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center sm:p-6"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="game-modal-title"
    >
      <div className="absolute inset-0 bg-black/75 backdrop-blur-sm" onClick={onClose} />
      <motion.div
        className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-2xl border border-line bg-surface sm:rounded-2xl"
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      >
        <button
          ref={closeRef}
          onClick={onClose}
          className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-black/60 text-white backdrop-blur hover:bg-black/80"
          aria-label="Close"
        >
          <CloseIcon width={18} height={18} />
        </button>

        {/* Player */}
        <div className="bg-black">
          {shown.video ? (
            <video
              key={shown.src}
              src={asset(shown.src)}
              poster={game.coverStyle === "art" ? asset(game.cover) : undefined}
              className="aspect-video w-full"
              autoPlay
              muted
              loop
              playsInline
              controls
            />
          ) : (
            <img src={asset(shown.src)} alt={`${game.title}: ${shown.label}`} className="aspect-video w-full object-contain" />
          )}
        </div>
        {media.length > 1 && (
          <div className="flex gap-2 overflow-x-auto border-b border-line p-3">
            {media.map((m, i) => (
              <button
                key={m.src}
                onClick={() => setCurrent(i)}
                className={`flex-none rounded-md px-3 py-1.5 font-mono text-xs transition-colors ${
                  i === current ? "bg-accent text-white" : "bg-white/5 text-muted hover:text-ink"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        )}

        <div className="grid gap-8 p-6 md:grid-cols-5 md:p-8">
          <div className="md:col-span-3">
            <p className="eyebrow mb-2">{game.genre}</p>
            <h3 id="game-modal-title" className="text-3xl font-bold text-ink">
              {game.title}
            </h3>
            <p className="mt-3 text-muted">{game.tagline}</p>

            <h4 className="mt-8 font-mono text-xs uppercase tracking-widest text-dim">
              {game.highlightsTitle ?? "What I built"}
            </h4>
            <ul className="mt-3 space-y-3 text-sm leading-relaxed text-ink/90">
              {game.highlights.map((h) => (
                <li key={h} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 flex-none rounded-sm bg-accent" />
                  {h}
                </li>
              ))}
            </ul>
          </div>

          <aside className="space-y-6 md:col-span-2">
            <div className="rounded-xl border border-line bg-surface-2/60 p-5">
              <dl className="space-y-4 text-sm">
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-dim">Role</dt>
                  <dd className="mt-1 text-ink">{game.role}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-dim">Status</dt>
                  <dd className="mt-1 text-ink">{game.status}</dd>
                </div>
                <div>
                  <dt className="font-mono text-[11px] uppercase tracking-widest text-dim">Tech</dt>
                  <dd className="mt-2 flex flex-wrap gap-1.5">
                    {game.technologies.map((t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
            </div>
            {links.length > 0 && (
              <div className="flex flex-col gap-2">
                {links.map((l) => (
                  <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="btn-primary">
                    {l.icon} {l.label}
                  </a>
                ))}
              </div>
            )}
          </aside>
        </div>
      </motion.div>
    </motion.div>
  );
};

const Games = () => {
  const [openId, setOpenId] = useState<string | null>(null);
  const open = games.find((g) => g.id === openId);

  return (
    <section id="games" className="py-24 md:py-32">
      <div className="container-site">
        <SectionHeading
          index="01"
          label="Games"
          title="Things I'm building"
          intro="Games I've programmed, from ongoing projects to game jams. Hover one to see it in action, or open it for a closer look."
        />
        <div className="space-y-20 md:space-y-28">
          {games.map((g, i) => (
            <GameRow key={g.id} game={g} index={i} onOpen={() => setOpenId(g.id)} />
          ))}
        </div>
      </div>
      <AnimatePresence>{open && <GameModal game={open} onClose={() => setOpenId(null)} />}</AnimatePresence>
    </section>
  );
};

export default Games;
