export type NavItem = {
  label: string;
  href: string;
  external?: boolean;
};

export type SocialLink = {
  label: string;
  href: string;
  icon: "linkedin" | "github" | "mail" | "x";
};

export const siteConfig = {
  name: "Almas Tanoli",
  role: "Full Stack Developer & Agentic AI Developer",
  avatar: "/avatar.svg",
  isAvailable: true,
  nav: [
    { label: "Work", href: "#work" },
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Resume", href: "#", external: true },
  ] satisfies NavItem[],
  socials: [
    { label: "GitHub", href: "https://github.com/", icon: "github" },
    { label: "LinkedIn", href: "https://linkedin.com/", icon: "linkedin" },
    { label: "Email", href: "mailto:hello@example.com", icon: "mail" },
  ] satisfies SocialLink[],
};
