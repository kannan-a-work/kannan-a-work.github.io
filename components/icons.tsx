import { brandIcons } from "@/lib/brandIcons";

type IconProps = { className?: string };

function Line({ className, children }: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {children}
    </svg>
  );
}

export function GitHubIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M12 .5C5.7.5.5 5.7.5 12c0 5.1 3.3 9.4 7.9 10.9.6.1.8-.2.8-.6v-2c-3.2.7-3.9-1.4-3.9-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.7 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0c2.3-1.5 3.3-1.2 3.3-1.2.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.4-2.7 5.4-5.3 5.7.4.3.8 1 .8 2.1v3.1c0 .4.2.7.8.6 4.6-1.5 7.9-5.8 7.9-10.9C23.5 5.7 18.3.5 12 .5Z" />
    </svg>
  );
}

export function LinkedInIcon({ className }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.55V9h3.57v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.22.79 24 1.77 24h20.45c.98 0 1.78-.78 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

export const MailIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="m3 7 9 6 9-6" />
  </Line>
);
export const DownloadIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="M12 3.5v12M7 10.5l5 5 5-5M4.5 20.5h15" />
  </Line>
);
export const ArrowRightIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="M5 12h14M13 6l6 6-6 6" />
  </Line>
);
export const ArrowUpRightIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="M7 17 17 7M8 7h9v9" />
  </Line>
);
export const ArrowUpIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="M12 19V5M6 11l6-6 6 6" />
  </Line>
);
export const MapPinIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21Z" />
    <circle cx="12" cy="9.5" r="2.5" />
  </Line>
);
export const PhoneIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="M5 4h3.5l1.7 4.3-2.2 1.4a11 11 0 0 0 5.3 5.3l1.4-2.2L19 14.5V18a2 2 0 0 1-2 2A14 14 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  </Line>
);
export const GradCapIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="m2.5 9 9.5-4.5L21.5 9 12 13.5 2.5 9Z" />
    <path d="M6.5 11v4.5c1.5 1.5 3.4 2 5.5 2s4-.5 5.5-2V11M21.5 9v5" />
  </Line>
);
export const BriefcaseIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <rect x="3" y="7" width="18" height="13" rx="2.5" />
    <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3 12.5h18" />
  </Line>
);
export const ServerIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <rect x="3.5" y="4" width="17" height="7" rx="2" />
    <rect x="3.5" y="13" width="17" height="7" rx="2" />
    <path d="M7.5 7.5h.01M7.5 16.5h.01M11 7.5h5.5M11 16.5h5.5" />
  </Line>
);
export const LayoutIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <rect x="3" y="4" width="18" height="16" rx="2.5" />
    <path d="M3 9h18M9 9v11" />
  </Line>
);
export const CloudIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18 10a4.25 4.25 0 0 1-.5 8.5H7Z" />
  </Line>
);
export const DatabaseIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <ellipse cx="12" cy="5.5" rx="7.5" ry="2.75" />
    <path d="M4.5 5.5v13c0 1.5 3.4 2.75 7.5 2.75s7.5-1.25 7.5-2.75v-13M4.5 12c0 1.5 3.4 2.75 7.5 2.75S19.5 13.5 19.5 12" />
  </Line>
);
export const BracesIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="M8 4H7a2 2 0 0 0-2 2v4a2 2 0 0 1-2 2 2 2 0 0 1 2 2v4a2 2 0 0 0 2 2h1M16 4h1a2 2 0 0 1 2 2v4a2 2 0 0 0 2 2 2 2 0 0 0-2 2v4a2 2 0 0 1-2 2h-1" />
  </Line>
);
export const ShieldIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.2 7.5 9.5 4.3-1.3 7.5-4.9 7.5-9.5V6L12 3Z" />
    <path d="m9 12 2 2 4-4" />
  </Line>
);
export const UsersIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <circle cx="9" cy="8" r="3.5" />
    <path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.6a3.5 3.5 0 0 1 0 6.8M18.5 14a6.5 6.5 0 0 1 3 6" />
  </Line>
);
export const BoxIcon = ({ className }: IconProps) => (
  <Line className={className}>
    <path d="M21 8 12 3 3 8v8l9 5 9-5V8Z" />
    <path d="m3 8 9 5 9-5M12 13v8" />
  </Line>
);

const generic: Record<string, (p: IconProps) => React.ReactElement> = {
  aws: CloudIcon,
  sqlserver: DatabaseIcon,
  rest: BracesIcon,
  server: ServerIcon,
  layout: LayoutIcon,
  cloud: CloudIcon,
  database: DatabaseIcon,
  shield: ShieldIcon,
  users: UsersIcon,
  box: BoxIcon,
};

/** Technology mark: official brand path where available, neutral line icon otherwise. */
export function TechIcon({ name, className, brandColor = false }: IconProps & { name: string; brandColor?: boolean }) {
  const brand = brandIcons[name];
  if (brand) {
    return (
      <svg
        className={className}
        viewBox="0 0 24 24"
        fill={brandColor ? brand.color : "currentColor"}
        aria-hidden="true"
        focusable="false"
      >
        <path d={brand.path} />
      </svg>
    );
  }
  const Generic = generic[name] ?? BracesIcon;
  return <Generic className={className} />;
}

export function brandColorOf(name: string): string {
  return brandIcons[name]?.color ?? "#2dd4bf";
}
