type Platform = string | undefined;

export function SocialIcon({
  platform,
  className,
}: {
  platform: Platform;
  className?: string;
}) {
  const c = className || "h-5 w-5";
  switch (platform) {
    case "x":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path
            fill="currentColor"
            d="M18.244 2H21l-6.52 7.45L22 22h-6.787l-4.756-6.214L4.8 22H2l7.0-8L1.5 2h6.926l4.31 5.704L18.244 2Zm-2.38 18h2.06L8.214 4H6.066l9.798 16Z"
          />
        </svg>
      );
    case "telegram":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path
            fill="currentColor"
            d="M9.94 14.6 9.79 18.2c.42 0 .6-.18.82-.4l1.97-1.87 4.08 2.99c.75.41 1.29.2 1.49-.69l2.7-12.62.01-.01c.24-1.12-.4-1.56-1.13-1.29L3.7 9.85c-1.1.43-1.08 1.04-.19 1.32l4.27 1.33 9.93-6.26c.47-.31.9-.14.55.18L9.94 14.6Z"
          />
        </svg>
      );
    case "discord":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path
            fill="currentColor"
            d="M19.27 5.33A17.42 17.42 0 0 0 14.92 4l-.2.36c1.6.4 2.96 1.07 4.22 2.05a14.6 14.6 0 0 0-13.88 0c1.26-.98 2.62-1.65 4.22-2.05L9.08 4a17.42 17.42 0 0 0-4.35 1.33C2.16 9.19 1.46 12.93 1.8 16.63 3.55 17.94 5.25 18.74 6.94 19.27l1.05-1.41a10.1 10.1 0 0 1-1.6-.78c.14-.1.27-.21.4-.32a12.66 12.66 0 0 0 10.42 0c.13.11.26.22.4.32-.5.3-1.03.56-1.6.78l1.05 1.41c1.69-.53 3.39-1.33 5.14-2.64.4-4.27-.7-7.98-2.93-11.3ZM8.52 14.5c-1.03 0-1.88-.94-1.88-2.1s.83-2.1 1.88-2.1c1.05 0 1.9.94 1.88 2.1.02 1.16-.83 2.1-1.88 2.1Zm6.96 0c-1.03 0-1.88-.94-1.88-2.1s.83-2.1 1.88-2.1c1.05 0 1.9.94 1.88 2.1 0 1.16-.83 2.1-1.88 2.1Z"
          />
        </svg>
      );
    case "medium":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path
            fill="currentColor"
            d="M13.54 12c0 3.04-2.46 5.5-5.5 5.5S2.54 15.04 2.54 12 5 6.5 8.04 6.5s5.5 2.46 5.5 5.5Zm6.84 0c0 2.84-1.23 5.14-2.75 5.14-1.52 0-2.75-2.3-2.75-5.14s1.23-5.14 2.75-5.14c1.52 0 2.75 2.3 2.75 5.14Zm2.62 0c0 2.55-.43 4.62-.96 4.62-.53 0-.96-2.07-.96-4.62s.43-4.62.96-4.62c.53 0 .96 2.07.96 4.62Z"
          />
        </svg>
      );
    case "email":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path
            fill="currentColor"
            d="M2 5.5A2.5 2.5 0 0 1 4.5 3h15A2.5 2.5 0 0 1 22 5.5v13a2.5 2.5 0 0 1-2.5 2.5h-15A2.5 2.5 0 0 1 2 18.5v-13Zm2.7-.5 7.3 5.6L19.3 5H4.7Zm15.3 1.7-7.46 5.72a1 1 0 0 1-1.22 0L4 6.7V18.5c0 .28.22.5.5.5h15c.28 0 .5-.22.5-.5V6.7Z"
          />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 1.5A10.5 10.5 0 0 0 1.5 12c0 4.64 3 8.57 7.18 9.97.53.1.72-.23.72-.5v-1.86c-2.92.63-3.53-1.4-3.53-1.4-.48-1.2-1.17-1.53-1.17-1.53-.96-.66.07-.64.07-.64 1.06.07 1.62 1.09 1.62 1.09.94 1.61 2.47 1.15 3.07.88.1-.68.37-1.15.67-1.42-2.33-.26-4.79-1.16-4.79-5.18 0-1.14.41-2.07 1.08-2.8-.11-.27-.47-1.34.1-2.79 0 0 .88-.28 2.89 1.07a10 10 0 0 1 5.26 0c2-1.35 2.88-1.07 2.88-1.07.58 1.45.21 2.52.1 2.79.68.73 1.08 1.66 1.08 2.8 0 4.03-2.47 4.92-4.82 5.18.38.33.72.97.72 1.95v2.9c0 .28.19.61.73.5A10.5 10.5 0 0 0 22.5 12 10.5 10.5 0 0 0 12 1.5Z"
          />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path
            fill="currentColor"
            d="M6 9h-3.5v12H6V9Zm.2-3.7a2 2 0 1 1-4 0 2 2 0 0 1 4 0ZM21.5 21h-3.5v-5.85c0-1.4-.03-3.2-1.95-3.2-1.96 0-2.26 1.53-2.26 3.1V21H10.3V9h3.36v1.64h.05c.47-.88 1.6-1.8 3.3-1.8 3.53 0 4.18 2.33 4.18 5.36V21Z"
          />
        </svg>
      );
    case "youtube":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path
            fill="currentColor"
            d="M21.6 7.2c-.23-.85-.91-1.52-1.77-1.75C18.27 5 12 5 12 5s-6.27 0-7.83.44A2.5 2.5 0 0 0 2.4 7.2C2 8.77 2 12 2 12s0 3.23.4 4.8c.23.85.9 1.53 1.77 1.76C5.73 19 12 19 12 19s6.27 0 7.83-.44a2.5 2.5 0 0 0 1.77-1.76C22 15.23 22 12 22 12s0-3.23-.4-4.8ZM10 15V9l5.2 3L10 15Z"
          />
        </svg>
      );
    case "website":
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <path
            fill="currentColor"
            d="M12 2a10 10 0 1 0 .001 20.001A10 10 0 0 0 12 2Zm6.93 6h-2.95a15.65 15.65 0 0 0-1.38-3.56A8.03 8.03 0 0 1 18.93 8ZM12 4c.86 1.2 1.56 2.65 2.05 4h-4.1A14.4 14.4 0 0 1 12 4Zm-8.93 8a8 8 0 0 1 .35-2H6.6a16.7 16.7 0 0 0 0 4H3.42a8 8 0 0 1-.35-2Zm.93 4h2.95c.34 1.27.79 2.46 1.38 3.56A8.03 8.03 0 0 1 3.96 16Zm2.95-8H3.96a8.03 8.03 0 0 1 4.34-3.56A15.65 15.65 0 0 0 6.91 8ZM12 20c-.86-1.2-1.56-2.65-2.05-4h4.1A14.4 14.4 0 0 1 12 20Zm2.47-6h-4.94a14.7 14.7 0 0 1 0-4h4.94a14.7 14.7 0 0 1 0 4Zm.13 5.56c.59-1.1 1.04-2.29 1.38-3.56h2.95a8.03 8.03 0 0 1-4.34 3.56ZM17.4 14a16.7 16.7 0 0 0 0-4h3.18a8 8 0 0 1 0 4h-3.18Z"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={c} aria-hidden="true">
          <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
          <path
            d="M8 12h8M12 8v8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );
  }
}

export function platformLabel(platform: Platform): string {
  switch (platform) {
    case "x":
      return "X (Twitter)";
    case "telegram":
      return "Telegram";
    case "discord":
      return "Discord";
    case "medium":
      return "Medium";
    case "email":
      return "Email";
    case "github":
      return "GitHub";
    case "linkedin":
      return "LinkedIn";
    case "youtube":
      return "YouTube";
    case "website":
      return "Website";
    default:
      return "Link";
  }
}
