import { profile } from "../lib/content";
import { SocialLinks } from "./ui";

const Footer = () => (
  <footer className="border-t border-line py-8">
    <div className="container-site flex flex-col items-center justify-between gap-4 sm:flex-row">
      <p className="text-sm text-dim">
        © {new Date().getFullYear()} {profile.fullName} · Built with React, Three.js & Tailwind
      </p>
      <SocialLinks />
    </div>
  </footer>
);

export default Footer;
