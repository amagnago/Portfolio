import { motion } from "framer-motion";
import type { ReactNode } from "react";
import { profile } from "../lib/content";
import { SocialIcon } from "./Icons";

/** Fades and lifts its children in the first time they scroll into view. */
export const Reveal = ({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);

export const SectionHeading = ({
  index,
  label,
  title,
  intro,
}: {
  index: string;
  label: string;
  title: string;
  intro?: string;
}) => (
  <Reveal className="mb-10 md:mb-14">
    <p className="eyebrow mb-3">
      <span className="text-dim">{index} /</span> {label}
    </p>
    <h2 className="text-3xl font-bold text-ink md:text-5xl">{title}</h2>
    {intro && <p className="mt-4 max-w-2xl text-base text-muted md:text-lg">{intro}</p>}
  </Reveal>
);

export const SocialLinks = ({ className = "" }: { className?: string }) => (
  <ul className={`flex items-center gap-1 ${className}`}>
    {profile.socials.map((s) => (
      <li key={s.id}>
        <a
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={s.label}
          title={s.label}
          className="grid h-10 w-10 place-items-center rounded-lg text-muted transition-colors hover:bg-white/5 hover:text-accent-soft"
        >
          <SocialIcon id={s.id} width={18} height={18} />
        </a>
      </li>
    ))}
  </ul>
);
