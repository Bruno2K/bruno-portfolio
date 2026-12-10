import { experiencePath, projectsPath } from "../i18n/routing.ts";

export const resumePath = "/bruno-ferreira-resume-en.pdf";

export const site = {
  name: "Bruno Ferreira",
  role: "Senior Backend Engineer",
  location: "Based in Brazil · Open to remote roles",
  contactEmail: "brunop2.ferreira@gmail.com",
  contactAvailability: "Open to senior software engineering conversations",
  lead: "I build and modernize backend systems for customer support, payments, and business operations, working hands-on with APIs, databases, and integrations.",
  description:
    "Senior Backend Engineer building and modernizing systems for customer support, payments, and business operations.",
  footerBlurb:
    "Senior Backend Engineer building systems for customer support, payments, and business operations.",
  ogTitle: "Bruno Ferreira — Senior Backend Engineer",
  ogImageAlt: "Bruno Ferreira — Software Engineering Portfolio",
  social: {
    github: "https://github.com/Bruno2K",
    linkedin: "https://www.linkedin.com/in/bruno-patrick-a70a5115a/",
  },
  portrait: {
    src: "/images/portfolio/bruno-ferreira-portrait.jpg",
    alt: "Bruno Ferreira smiling on a wooden outdoor deck, wearing glasses and a white T-shirt.",
  },
} as const;

export const nav = [
  { label: "About", href: "/#about" },
  { label: "Professional Experience", href: experiencePath },
  { label: "Personal Projects", href: projectsPath },
] as const;

export const footerNav = [...nav, { label: "Contact", href: "/contact" }] as const;
