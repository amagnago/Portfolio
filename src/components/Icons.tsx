import type { SVGProps } from "react";
import type { SocialId } from "../lib/content";

type P = SVGProps<SVGSVGElement>;

const base = (props: P): P => ({
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  "aria-hidden": true,
  ...props,
});

export const GithubIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.33-1.29-1.69-1.29-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.26 5.67.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

export const LinkedinIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
  </svg>
);

export const XIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23 5.45-6.23Zm-1.16 17.52h1.83L7.08 4.13H5.12l11.96 15.64Z" />
  </svg>
);

export const DiscordIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M20.32 4.37A19.8 19.8 0 0 0 15.4 2.84a13.7 13.7 0 0 0-.63 1.29 18.4 18.4 0 0 0-5.53 0 12.6 12.6 0 0 0-.64-1.29 19.7 19.7 0 0 0-4.92 1.53C.56 9.04-.28 13.6.14 18.09a19.9 19.9 0 0 0 6.03 3.05c.49-.67.92-1.37 1.3-2.11a12.9 12.9 0 0 1-2.04-.98c.17-.13.34-.26.5-.39a14.2 14.2 0 0 0 12.14 0c.16.14.33.27.5.39-.65.39-1.33.71-2.05.98.38.74.81 1.44 1.3 2.11a19.8 19.8 0 0 0 6.04-3.05c.5-5.2-.84-9.72-3.54-13.72ZM8.02 15.33c-1.18 0-2.16-1.09-2.16-2.42 0-1.34.96-2.43 2.16-2.43 1.21 0 2.18 1.1 2.16 2.43 0 1.33-.96 2.42-2.16 2.42Zm7.97 0c-1.18 0-2.15-1.09-2.15-2.42 0-1.34.95-2.43 2.15-2.43 1.21 0 2.18 1.1 2.16 2.43 0 1.33-.95 2.42-2.16 2.42Z" />
  </svg>
);

export const ItchIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M3.13 1.34C2.08 1.97.02 4.34 0 4.96v1.03c0 1.31 1.22 2.46 2.33 2.46 1.33 0 2.44-1.1 2.44-2.41 0 1.31 1.07 2.41 2.4 2.41s2.37-1.1 2.37-2.41c0 1.31 1.13 2.41 2.46 2.41h.02c1.33 0 2.46-1.1 2.46-2.41 0 1.31 1.04 2.41 2.37 2.41s2.4-1.1 2.4-2.41c0 1.31 1.11 2.41 2.44 2.41C22.78 8.45 24 7.3 24 5.99V4.96c-.02-.62-2.08-2.99-3.13-3.62-3.25-.11-5.5-.13-8.87-.13-3.37 0-7.96.05-8.87.13Zm6.39 6.49a2.77 2.77 0 0 1-4.79 0 2.76 2.76 0 0 1-2.4 1.39c-.24 0-.47-.04-.7-.1-.31 3.35-.11 8.15.95 9.48 2.76.76 7.85 1.11 9.42 1.11 1.57 0 6.66-.35 9.42-1.11 1.06-1.33 1.26-6.13.95-9.48-.23.06-.46.1-.7.1a2.76 2.76 0 0 1-2.4-1.39 2.77 2.77 0 0 1-4.79 0A2.79 2.79 0 0 1 12 9.22a2.79 2.79 0 0 1-2.48-1.39Zm-1.66 2.82c.91 0 1.72 0 2.72 1.1.79-.08 1.62-.13 2.44-.13.82 0 1.65.05 2.44.13 1-1.1 1.81-1.1 2.72-1.1.43 0 2.15 0 3.35 3.37l1.29 4.62c.95 3.43-.31 3.52-1.87 3.52-2.32-.09-3.6-1.77-3.6-3.45-1.28.21-2.78.31-4.33.31-1.55 0-3.05-.1-4.33-.31 0 1.68-1.28 3.36-3.6 3.45-1.56 0-2.82-.09-1.87-3.52L4.51 14c1.2-3.37 2.92-3.37 3.35-3.37ZM12 13.29s-2.47 2.27-2.91 3.07l1.62-.07v1.42c0 .07.65.04 1.29.01.64.03 1.29.06 1.29-.01v-1.42l1.62.07c-.44-.8-2.91-3.07-2.91-3.07Z" />
  </svg>
);

export const MailIcon = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

export const DownloadIcon = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" />
  </svg>
);

export const ArrowIcon = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14m-6-6 6 6-6 6" />
  </svg>
);

export const ExternalIcon = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M14 4h6v6M10 14 20 4M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5" />
  </svg>
);

export const CloseIcon = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const PlayIcon = (p: P) => (
  <svg {...base(p)} fill="currentColor">
    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5Z" />
  </svg>
);

export const CopyIcon = (p: P) => (
  <svg {...base(p)} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="9" width="12" height="12" rx="2" />
    <path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" />
  </svg>
);

export const SocialIcon = ({ id, ...p }: P & { id: SocialId }) => {
  switch (id) {
    case "github":
      return <GithubIcon {...p} />;
    case "linkedin":
      return <LinkedinIcon {...p} />;
    case "twitter":
      return <XIcon {...p} />;
    case "discord":
      return <DiscordIcon {...p} />;
    case "itch":
      return <ItchIcon {...p} />;
    default:
      return <MailIcon {...p} />;
  }
};
