import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { asset, games, profile } from "../lib/content";
import { ArrowIcon, DownloadIcon } from "./Icons";
import { SocialLinks } from "./ui";

/** Lightweight particle network; pauses when the hero is off-screen and respects reduced motion. */
const ParticleField = () => {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      w = canvas.offsetWidth;
      h = canvas.offsetHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const count = w < 640 ? 40 : 70;
    const pts = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
    }));

    let raf = 0;
    let visible = true;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of pts) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > w) p.vx *= -1;
        if (p.y < 0 || p.y > h) p.vy *= -1;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(196,150,255,0.6)";
        ctx.fill();
      }
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const a = pts[i];
          const b = pts[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(168,85,247,${0.18 * (1 - d / 120)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    };
    draw();

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visible && !reduce) raf = requestAnimationFrame(draw);
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={ref} className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden />;
};

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const } },
};

const Hero = () => (
  <section id="top" className="relative flex min-h-[100svh] items-center overflow-hidden pt-16">
    {/* Background: muted gameplay loop under a heavy gradient, then particles */}
    <div className="absolute inset-0" aria-hidden>
      <video
        className="h-full w-full object-cover opacity-25"
        src={asset(profile.heroVideo)}
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-bg/70 via-bg/80 to-bg" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(168,85,247,0.25),transparent_55%)]" />
      <div className="grid-bg absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
    </div>
    <ParticleField />

    <div className="container-site relative">
      <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
        {profile.available && (
          <motion.p
            variants={item}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            {profile.availability}
          </motion.p>
        )}

        <motion.p variants={item} className="eyebrow mb-4">
          {profile.role} · {profile.stack}
        </motion.p>

        <motion.h1
          variants={item}
          className="text-5xl font-bold leading-[0.95] text-ink sm:text-6xl md:text-8xl"
        >
          {profile.fullName.split(" ")[0]}
          <br />
          <span className="bg-gradient-to-r from-accent-soft via-accent to-accent-dark bg-clip-text text-transparent">
            {profile.fullName.split(" ").slice(1).join(" ")}
          </span>
        </motion.h1>

        <motion.p variants={item} className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">
          {profile.tagline}
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3">
          <a href="#games" className="btn-primary">
            See my games <ArrowIcon width={16} height={16} />
          </a>
          <a href={asset(profile.cvUrl)} target="_blank" rel="noopener noreferrer" className="btn-ghost">
            <DownloadIcon width={16} height={16} /> Download CV
          </a>
          <SocialLinks className="ml-1" />
        </motion.div>

        <motion.dl variants={item} className="mt-14 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-6">
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-widest text-dim">Currently</dt>
            <dd className="mt-1 text-sm text-ink">Lead Dev @ DeViouS Creations</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-widest text-dim">Building</dt>
            <dd className="mt-1 text-sm text-ink">{games.filter((g) => g.status === "In development").map((g) => g.title).join(" & ")}</dd>
          </div>
          <div>
            <dt className="font-mono text-[11px] uppercase tracking-widest text-dim">Based in</dt>
            <dd className="mt-1 text-sm text-ink">{profile.location}</dd>
          </div>
        </motion.dl>
      </motion.div>
    </div>

  </section>
);

export default Hero;
