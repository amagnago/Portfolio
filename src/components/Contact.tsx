import { useState } from "react";
import { asset, profile } from "../lib/content";
import { CopyIcon, DownloadIcon, MailIcon, SocialIcon } from "./Icons";
import { Reveal } from "./ui";

const Contact = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 md:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(168,85,247,0.22),transparent_60%)]" aria-hidden />
      <div className="container-site relative text-center">
        <Reveal>
          <p className="eyebrow mb-4">
            <span className="text-dim">06 /</span> Contact
          </p>
          <h2 className="mx-auto max-w-3xl text-4xl font-bold text-ink md:text-6xl">
            Need gameplay code that <span className="text-accent-soft">feels right</span>?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-muted md:text-lg">
            I'm open to freelance gigs, studio roles and game jam teams. The fastest way to reach me is email or Discord.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            <a href={`mailto:${profile.email}`} className="btn-primary px-6 py-3.5 text-base">
              <MailIcon width={18} height={18} /> {profile.email}
            </a>
            <button onClick={copy} className="btn-ghost px-4 py-3.5" aria-live="polite">
              <CopyIcon width={16} height={16} /> {copied ? "Copied!" : "Copy"}
            </button>
            <a href={asset(profile.cvUrl)} target="_blank" rel="noopener noreferrer" className="btn-ghost px-6 py-3.5">
              <DownloadIcon width={16} height={16} /> CV (PDF)
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap justify-center gap-3">
            {profile.socials.map((s) => (
              <li key={s.id}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-line bg-white/[0.03] px-4 py-2 text-sm text-muted transition-colors hover:border-accent/50 hover:text-ink"
                >
                  <SocialIcon id={s.id} width={16} height={16} /> {s.label}
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
