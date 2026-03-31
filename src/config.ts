// =============================================================================
// Site Configuration
// Edit ONLY this file to customize all content across the site.
// All animations, layouts, and styles are controlled by the components.
// =============================================================================

import type { ThemeMode } from './contexts/ThemeContext';

// -- Site-wide settings -------------------------------------------------------
export interface SiteConfig {
  title: string;
  description: string;
  language: string;
}

export const siteConfig: SiteConfig = {
  title: "Dual Mode Portfolio",
  description: "Creative portfolio showcasing graphic design and software development work",
  language: "en",
};

// -- Mode-specific content ----------------------------------------------------
export interface ModeContent {
  hero: HeroConfig;
  projects: ProjectsConfig;
  gallery: GalleryConfig;
  experience: ExperienceConfig;
  footer: FooterConfig;
}

// -- Hero Section -------------------------------------------------------------
export interface HeroNavItem {
  label: string;
  sectionId: string;
  icon: "disc" | "play" | "calendar" | "music" | "code" | "palette" | "briefcase" | "user";
}

export interface HeroConfig {
  backgroundImage: string;
  brandName: string;
  decodeText: string;
  decodeChars: string;
  subtitle: string;
  ctaPrimary: string;
  ctaPrimaryTarget: string;
  ctaSecondary: string;
  ctaSecondaryTarget: string;
  cornerLabel: string;
  cornerDetail: string;
  navItems: HeroNavItem[];
}

// -- Projects Section (Album Cube) -------------------------------------------
export interface Project {
  id: number;
  title: string;
  subtitle: string;
  image: string;
  description: string;
  tags: string[];
}

export interface ProjectsConfig {
  projects: Project[];
  cubeTextures: string[];
  scrollHint: string;
}

// -- Gallery Section ----------------------------------------------------------
export interface GalleryImage {
  id: number;
  src: string;
  title: string;
  category: string;
}

export interface ParallaxImage {
  id: number;
  src: string;
  alt: string;
}

export interface GalleryConfig {
  sectionLabel: string;
  sectionTitle: string;
  galleryLabel: string;
  galleryTitle: string;
  marqueeTexts: string[];
  endCtaText: string;
  parallaxImagesTop: ParallaxImage[];
  parallaxImagesBottom: ParallaxImage[];
  galleryImages: GalleryImage[];
}

// -- Experience Section (Tour Schedule) --------------------------------------
export interface Experience {
  id: number;
  date: string;
  time: string;
  title: string;
  company: string;
  status: "current" | "completed" | "upcoming";
  image: string;
  description: string;
}

export interface StatusLabels {
  current: string;
  completed: string;
  upcoming: string;
  default: string;
}

export interface ExperienceConfig {
  sectionLabel: string;
  sectionTitle: string;
  spinnerImage: string;
  viewButtonText: string;
  detailsButtonText: string;
  bottomNote: string;
  bottomCtaText: string;
  statusLabels: StatusLabels;
  experiences: Experience[];
}

// -- Footer Section -----------------------------------------------------------
export interface FooterImage {
  id: number;
  src: string;
}

export interface SocialLink {
  icon: "instagram" | "twitter" | "youtube" | "music" | "github" | "linkedin" | "dribbble" | "behance" | "code";
  label: string;
  href: string;
}

export interface FooterConfig {
  portraitImage: string;
  portraitAlt: string;
  heroTitle: string;
  heroSubtitle: string;
  profileLabel: string;
  profileName: string;
  profileSubtitle: string;
  brandName: string;
  brandDescription: string;
  quickLinksTitle: string;
  quickLinks: string[];
  contactTitle: string;
  emailLabel: string;
  email: string;
  phoneLabel: string;
  phone: string;
  addressLabel: string;
  address: string;
  newsletterTitle: string;
  newsletterDescription: string;
  newsletterButtonText: string;
  subscribeAlertMessage: string;
  copyrightText: string;
  bottomLinks: string[];
  socialLinks: SocialLink[];
  galleryImages: FooterImage[];
}

// =============================================================================
// GRAPHIC DESIGN MODE CONTENT
// =============================================================================

export const graphicDesignContent: ModeContent = {
  hero: {
    backgroundImage: "/hero-design.jpg",
    brandName: "ARTISTRY",
    decodeText: "CREATIVE",
    decodeChars: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*",
    subtitle: "Visual Storyteller & Brand Designer",
    ctaPrimary: "View Work",
    ctaPrimaryTarget: "projects",
    ctaSecondary: "Get in Touch",
    ctaSecondaryTarget: "contact",
    cornerLabel: "Based in",
    cornerDetail: "New York, NY",
    navItems: [
      { label: "Work", sectionId: "projects", icon: "palette" },
      { label: "Gallery", sectionId: "gallery", icon: "play" },
      { label: "Experience", sectionId: "experience", icon: "briefcase" },
      { label: "Contact", sectionId: "contact", icon: "user" },
    ],
  },

  projects: {
    projects: [
      {
        id: 1,
        title: "LUMINA",
        subtitle: "Brand Identity",
        image: "/project-lumina.jpg",
        description: "Complete brand identity for a luxury lighting company",
        tags: ["Branding", "Identity", "Print"],
      },
      {
        id: 2,
        title: "FLORA",
        subtitle: "Editorial Design",
        image: "/project-flora.jpg",
        description: "Botanical magazine layout and art direction",
        tags: ["Editorial", "Layout", "Art Direction"],
      },
      {
        id: 3,
        title: "NOVA",
        subtitle: "Packaging",
        image: "/project-nova.jpg",
        description: "Premium skincare packaging design",
        tags: ["Packaging", "3D", "Print"],
      },
      {
        id: 4,
        title: "ECHO",
        subtitle: "Digital Art",
        image: "/project-echo.jpg",
        description: "Social media campaign for music festival",
        tags: ["Digital", "Social", "Motion"],
      },
    ],
    cubeTextures: [
      "/cube-design-1.jpg",
      "/cube-design-2.jpg",
      "/cube-design-3.jpg",
      "/cube-design-4.jpg",
      "/cube-design-5.jpg",
      "/cube-design-6.jpg",
    ],
    scrollHint: "Scroll to explore projects",
  },

  gallery: {
    sectionLabel: "Portfolio",
    sectionTitle: "SELECTED WORKS",
    galleryLabel: "Gallery",
    galleryTitle: "VISUAL JOURNEY",
    marqueeTexts: ["BRANDING", "EDITORIAL", "PACKAGING", "DIGITAL", "MOTION", "ART DIRECTION"],
    endCtaText: "Let's create something beautiful together",
    parallaxImagesTop: [
      { id: 1, src: "/gallery-d-1.jpg", alt: "Brand work" },
      { id: 2, src: "/gallery-d-2.jpg", alt: "Editorial spread" },
      { id: 3, src: "/gallery-d-3.jpg", alt: "Packaging design" },
      { id: 4, src: "/gallery-d-4.jpg", alt: "Digital art" },
      { id: 5, src: "/gallery-d-5.jpg", alt: "Typography" },
      { id: 6, src: "/gallery-d-6.jpg", alt: "Poster design" },
    ],
    parallaxImagesBottom: [
      { id: 1, src: "/gallery-d-7.jpg", alt: "Logo design" },
      { id: 2, src: "/gallery-d-8.jpg", alt: "Campaign" },
      { id: 3, src: "/gallery-d-9.jpg", alt: "Illustration" },
      { id: 4, src: "/gallery-d-10.jpg", alt: "Web design" },
      { id: 5, src: "/gallery-d-11.jpg", alt: "Photography" },
      { id: 6, src: "/gallery-d-12.jpg", alt: "Motion graphics" },
    ],
    galleryImages: [
      { id: 1, src: "/8.jpg", title: "Pacific Calm", category: "Branding" },
      { id: 2, src: "/5.jpg", title: "Flora Magazine", category: "Editorial" },
      { id: 3, src: "/3.jpg", title: "Ultimate Skincare", category: "Packaging" },
      { id: 4, src: "/7.jpg", title: "Innovation", category: "Digital" },
      { id: 5, src: "/work-d-5.jpg", title: "Aurora Type", category: "Typography" },
      { id: 6, src: "/6.jpg", title: "Prism Studio", category: "Identity" },
    ],
  },

  experience: {
    sectionLabel: "Career",
    sectionTitle: "EXPERIENCE",
    spinnerImage: "/spinner-design.png",
    viewButtonText: "View Details",
    detailsButtonText: "Learn More",
    bottomNote: "Always open to new opportunities",
    bottomCtaText: "Let's Connect",
    statusLabels: {
      current: "Present",
      completed: "Completed",
      upcoming: "Upcoming",
      default: "View",
    },
    experiences: [
      {
        id: 1,
        date: "2023.10",
        time: "Present",
        title: "Junior Designer",
        company: "HARLEM CHEMICAL GROUP OF COMPANIES HCGC",
        status: "current",
        image: "/exp-google.jpg",
        description: "Leading brand identity projects",
      },
      {
        id: 2,
        date: "2026.05",
        time: "Future",
        title: "Creative Director",
        company: "Freelance",
        status: "upcoming",
        image: "/exp-freelance.jpg",
        description: "Launching independent creative practice",
      },
    ],
  },

  footer: {
    portraitImage: "/S2.png",
    portraitAlt: "Creative portrait",
    heroTitle: "LET'S CREATE",
    heroSubtitle: "Something Extraordinary",
    profileLabel: "Designer",
    profileName: "Takudzwa Musapingura",
    profileSubtitle: "Visual Storyteller",
    brandName: "ARTISTRY",
    brandDescription: "Crafting visual experiences that inspire, engage, and leave lasting impressions. Every project is an opportunity to tell a unique story.",
    quickLinksTitle: "Quick Links",
    quickLinks: ["Portfolio", "Services", "About", "Blog"],
    contactTitle: "Get in Touch",
    emailLabel: "Email",
    email: "takudzwamusa73@gmail.com",
    phoneLabel: "Phone",
    phone: "+27 (069) 569-1537",
    addressLabel: "Studio",
    address: "73 Dalton road, Belhar, SA",
    newsletterTitle: "Stay Inspired",
    newsletterDescription: "Subscribe for design insights and project updates",
    newsletterButtonText: "Subscribe",
    subscribeAlertMessage: "Thanks for subscribing!",
    copyrightText: "© 2026 Artistry Studio. All rights reserved.",
    bottomLinks: ["Privacy Policy", "Terms of Service"],
    socialLinks: [
      { icon: "instagram", label: "Instagram", href: "https://www.instagram.com/bouncebearbeard/" },
      { icon: "dribbble", label: "Dribbble", href: "https://dribbble.com/shots/27230517-Portfolio?new_shot_upload=true&utm_source=Clipboard_Shot&utm_campaign=Musapingura&utm_content=Portfolio&utm_medium=Social_Share&utm_source=Clipboard_Shot&utm_campaign=Musapingura&utm_content=Portfolio&utm_medium=Social_Share" },
      { icon: "behance", label: "Behance", href: "https://www.behance.net/gallery/240949177/Portfolio" },
      { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/8a6733307" },
    ],
    galleryImages: [
      { id: 1, src: "/footer-d-1.jpg" },
      { id: 2, src: "/footer-d-2.jpg" },
      { id: 3, src: "/footer-d-3.jpg" },
      { id: 4, src: "/footer-d-4.jpg" },
    ],
  },
};

// =============================================================================
// SOFTWARE DEVELOPER MODE CONTENT
// =============================================================================

export const softwareDevContent: ModeContent = {
  hero: {
    backgroundImage: "/51.jpg",
    brandName: "CODECRAFT",
    decodeText: "DEVELOPER",
    decodeChars: "<>/{}[];:=+-*?!@#$%^&|~`",
    subtitle: "Full-Stack Engineer & Problem Solver",
    ctaPrimary: "View Projects",
    ctaPrimaryTarget: "projects",
    ctaSecondary: "Contact Me",
    ctaSecondaryTarget: "contact",
    cornerLabel: "Location",
    cornerDetail: "San Francisco, CA",
    navItems: [
      { label: "Projects", sectionId: "projects", icon: "code" },
      { label: "Gallery", sectionId: "gallery", icon: "play" },
      { label: "Experience", sectionId: "experience", icon: "briefcase" },
      { label: "Contact", sectionId: "contact", icon: "user" },
    ],
  },

  projects: {
    projects: [
      {
        id: 1,
        title: "NEXUS",
        subtitle: "SaaS Platform",
        image: "/90.png",
        description: "Real-time health monitoring application",
        tags: ["React", "TypeScript", "Python"],
      },
      {
        id: 2,
        title: "T-STORE",
        subtitle: "Mobile App",
        image: "/53.png",
        description: "E-commerce application for fashion retail",
        tags: ["Next.js", "Tailwind CSS", "JQuery"],
      },
      {
        id: 3,
        title: "Travel Tent",
        subtitle: "Web3 dApp",
        image: "/58.png",
        description: "E-commerce platform for travel gear using blockchain",
        tags: ["Solidity", "Ethers.js", "Next.js"],
      },
      {
        id: 4,
        title: "Wallpaper Wizard",
        subtitle: "Android App",
        image: "/60.png",
        description: "Wallpaper app with customizable backgrounds",
        tags: ["Java", "Kotlin", "Firebase"],
      },
    ],
    cubeTextures: [
      "/cube-dev-1.jpg",
      "/cube-dev-2.jpg",
      "/cube-dev-3.jpg",
      "/cube-dev-4.jpg",
      "/cube-dev-5.jpg",
      "/cube-dev-6.jpg",
    ],
    scrollHint: "Scroll to explore projects",
  },

  gallery: {
    sectionLabel: "Portfolio",
    sectionTitle: "CODE SHOWCASE",
    galleryLabel: "Gallery",
    galleryTitle: "TECH STACK",
    marqueeTexts: ["REACT", "TYPESCRIPT", "NODE.JS", "PYTHON", "AWS", "DOCKER", "KUBERNETES", "GRAPHQL"],
    endCtaText: "Let's build something amazing together",
    parallaxImagesTop: [
      { id: 1, src: "/gallery-dev-1.jpg", alt: "Code editor" },
      { id: 2, src: "/gallery-dev-2.jpg", alt: "Terminal" },
      { id: 3, src: "/gallery-dev-3.jpg", alt: "Server room" },
      { id: 4, src: "/gallery-dev-4.jpg", alt: "Dashboard" },
      { id: 5, src: "/gallery-dev-5.jpg", alt: "API docs" },
      { id: 6, src: "/gallery-dev-6.jpg", alt: "Architecture" },
    ],
    parallaxImagesBottom: [
      { id: 1, src: "/gallery-dev-7.jpg", alt: "Database" },
      { id: 2, src: "/gallery-dev-8.jpg", alt: "Cloud infra" },
      { id: 3, src: "/gallery-dev-9.jpg", alt: "CI/CD" },
      { id: 4, src: "/gallery-dev-10.jpg", alt: "Microservices" },
      { id: 5, src: "/gallery-dev-11.jpg", alt: "Security" },
      { id: 6, src: "/gallery-dev-12.jpg", alt: "Monitoring" },
    ],
    galleryImages: [
      { id: 1, src: "/project-nexus.jpg", title: "Nexus", category: "SaaS" },
      { id: 2, src: "/91.png", title: "Pulse Health", category: "Mobile" },
      { id: 3, src: "/project-vertex.jpg", title: "Vertex DeFi", category: "Web3" },
      { id: 4, src: "/project-orbit.jpg", title: "OrbitOps", category: "DevOps" },
      { id: 5, src: "/work-dev-5.jpg", title: "DataFlow", category: "Data" },
      { id: 6, src: "/work-dev-6.jpg", title: "CloudSync", category: "Cloud" },
    ],
  },

  experience: {
    sectionLabel: "Career",
    sectionTitle: "EXPERIENCE",
    spinnerImage: "/spinner-dev.png",
    viewButtonText: "View Project",
    detailsButtonText: "Learn More",
    bottomNote: "Open to new opportunities and collaborations",
    bottomCtaText: "Let's Talk",
    statusLabels: {
      current: "Active",
      completed: "Done",
      upcoming: "Soon",
      default: "View",
    },
    experiences: [
      {
        id: 1,
        date: "2023.10",
        time: "Present",
        title: "Junior Software Engineer",
        company: "HARLEM CHEMICAL GROUP OF COMPANIES HCGC",
        status: "current",
        image: "/exp-google.jpg",
        description: "Building scalable infrastructure for Google Cloud",
      },
      {
        id: 2,
        date: "2026.05",
        time: "Future",
        title: "Tech Lead",
        company: "Startup",
        status: "upcoming",
        image: "/exp-startup.jpg",
        description: "Leading engineering for AI startup",
      },
    ],
  },

  footer: {
    portraitImage: "/S2.png",
    portraitAlt: "Developer portrait",
    heroTitle: "LET'S BUILD",
    heroSubtitle: "The Future Together",
    profileLabel: "Developer",
    profileName: "Takudzwa Musapingura",
    profileSubtitle: "Full-Stack Engineer",
    brandName: "CODECRAFT",
    brandDescription: "Building scalable, performant, and user-centric applications. Passionate about clean code, system design, and pushing the boundaries of what's possible with technology.",
    quickLinksTitle: "Quick Links",
    quickLinks: ["Projects", "Skills", "About", "Blog"],
    contactTitle: "Get in Touch",
    emailLabel: "Email",
    email: "takudzwamusa73@gmail.com",
    phoneLabel: "Phone",
    phone: "+27 (069) 569-1537",
    addressLabel: "Studio",
    address: "73 Dalton road, Belhar, SA",
    newsletterTitle: "Stay Updated",
    newsletterDescription: "Subscribe for tech insights and project updates",
    newsletterButtonText: "Subscribe",
    subscribeAlertMessage: "Thanks for subscribing!",
    copyrightText: "© 2024 CodeCraft. All rights reserved.",
    bottomLinks: ["Privacy Policy", "Terms of Service"],
    socialLinks: [
      { icon: "github", label: "GitHub", href: "https://github.com/TakudzwaMusa" },
      { icon: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/in/8a6733307" },
      { icon: "behance", label: "Behance", href: "https://www.behance.net/gallery/240949177/Portfolio" },
      { icon: "youtube", label: "YouTube", href: "https://youtu.be/AjGAWzalhHw?si=NG16B-E_UW1BI-rZ" },
    ],
    galleryImages: [
      { id: 1, src: "/footer-dev-1.jpg" },
      { id: 2, src: "/footer-dev-2.jpg" },
      { id: 3, src: "/footer-dev-3.jpg" },
      { id: 4, src: "/footer-dev-4.jpg" },
    ],
  },
};

// Helper function to get current mode content
export const getModeContent = (mode: ThemeMode): ModeContent => {
  return mode === 'graphic-design' ? graphicDesignContent : softwareDevContent;
};