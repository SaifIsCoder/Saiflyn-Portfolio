import type { StaticImageData } from "next/image";
import unimateCover from "../../public/unimate.svg";
import vetopiaCover from "../../public/vetopia.svg";
import neonutricareCover from "../../public/neonutricare.svg";
import baseboltCover from "../../public/basebolt.svg";
import nasconCover from "../../public/nascon.svg";
import retinopathyCover from "../../public/retinopathy.svg";

import wanderlogueCover from "../../public/wanderlogue.webp";
import slideXCover from "../../public/slide-x.webp";
import growFreeCover from "../../public/grow-free.webp";
import formaCover from "../../public/forma.webp";
import personalPortfolioCover from "../../public/personal-portfolio.webp";
import gocartE3jvCover from "../../public/gocart-e3jv.webp";
import baseboltMarketingCover from "../../public/basebolt-marketing.webp";

export interface ProjectItem {
  title: string;
  description: string;
  image: StaticImageData;
  tech: string[];
  github?: string;
  live?: string;
  slug: string;
  longDescription?: string;
  features?: string[];
  challenges?: string;
  images?: StaticImageData[];
}

export const projectsData: ProjectItem[] = [
  {
    title: "uniMate",
    description:
      "Students can check attendance, track deadlines, and review grades alongside their weekly timetable.",
    longDescription:
      "I built uniMate for my final-year project at the University of Sargodha. Students can see their next class, check assignment deadlines, and read department announcements in one mobile app.\n\nTeachers and administrators manage academic records through a web dashboard. I connected both clients to a shared backend and integrated Gemini to help students understand their academic performance.",
    features: [
      "Daily and weekly class schedules",
      "Assignment and quiz tracking",
      "Attendance alerts and grade summaries",
      "Firebase notifications for academic updates",
      "AI-assisted academic performance analysis",
    ],
    challenges:
      "Students, teachers, and administrators need different levels of access to the same records. I implemented role-based permissions in the backend and synchronized updates across the web dashboard and mobile app.",
    image: unimateCover,
    tech: ["React Native", "React", "Node.js", "PostgreSQL", "Firebase", "Gemini API"],
    github: "https://github.com/SaifIsCoder/unimate-mobile-frontend",
    slug: "unimate",
  },
  {
    title: "Vetopia",
    description:
      "Pet owners can find a vet, book a visit, and discuss their pet’s health over a video call.",
    longDescription:
      "Vetopia brings vet discovery, appointments, and pet health records into one mobile app. Owners can create a profile for each pet and review past prescriptions before a consultation.\n\nI built the authentication and navigation flows in React Native and worked on appointment booking and real-time consultations.",
    features: [
      "Individual pet profiles",
      "Veterinarian search and appointment booking",
      "Health records and prescription history",
      "Remote consultations with LiveKit and WebRTC",
    ],
    challenges:
      "Pet health records need access controls even when someone requests data directly from the database. I used Supabase Row Level Security to enforce permissions for individual records.",
    image: vetopiaCover,
    tech: ["React Native", "Expo", "TypeScript", "Supabase", "LiveKit", "WebRTC"],
    github: "https://github.com/SaifIsCoder/vetopia",
    slug: "vetopia",
  },
  {
    title: "NeoNutriCare",
    description:
      "Families can complete a newborn nutrition risk questionnaire and ask questions about maternal health.",
    longDescription:
      "NeoNutriCare combines a newborn nutrition screening questionnaire with a maternal health information service. I built a FastAPI endpoint that uses a Random Forest model to estimate nutritional risk from questionnaire responses.\n\nFor questions about maternal health, the app searches a collection of reference materials and passes relevant passages to Gemini to inform its answers.",
    features: [
      "Questionnaire-based nutrition risk screening",
      "Random Forest predictions through a Python API",
      "Search across maternal health reference materials",
      "AI-generated answers based on retrieved passages",
    ],
    challenges:
      "A question can use different wording from the reference material. I used vector embeddings to find passages with a similar meaning and supplied those passages to Gemini alongside the question.",
    image: neonutricareCover,
    tech: ["Python", "FastAPI", "Random Forest", "Gemini API", "Supabase"],
    github: "https://github.com/SaifIsCoder/neonutricare-mobileapp",
    slug: "neonutricare",
  },
  {
    title: "BaseBolt CLI",
    description:
      "An interactive command-line tool that creates a Next.js SaaS starter with your choice of authentication and database.",
    longDescription:
      "BaseBolt turns the setup decisions for a new SaaS project into a series of terminal prompts. Developers name their app, choose a template, and pick the services they want to use.\n\nThe CLI uses those answers to generate a Next.js project and save its configuration. Developers can also select features such as a blog, a waitlist, and dark mode.",
    features: [
      "Interactive setup with project name validation",
      "NextAuth or Supabase authentication",
      "Supabase or Neon database options",
      "Optional marketing pages, blog, and waitlist",
    ],
    challenges:
      "Each setup choice affects the files a project needs. BaseBolt collects the answers in a typed configuration so the project generator and the saved settings use the same choices.",
    image: baseboltCover,
    tech: ["TypeScript", "Node.js", "Next.js", "Clack"],
    github: "https://github.com/SaifIsCoder/basebolt-cli",
    slug: "basebolt-cli",
  },
  {
    title: "NasCON 2026",
    description:
      "A sports league backend that schedules matches, manages team rosters, and calculates standings across tournament formats.",
    longDescription:
      "This backend was built for the NasCON 2026 app development competition. It supports multi-sport leagues and club operations, from player transfers to live score updates.\n\nOrganizers can generate fixtures for round-robin, Swiss, and elimination tournaments. The standings service ranks teams and applies head-to-head results and other tiebreakers.",
    features: [
      "Fixture generation for three tournament formats",
      "Roster management and player transfers",
      "Live score broadcasts",
      "League tables with head-to-head tiebreakers",
    ],
    challenges:
      "Tournament formats follow different pairing rules. The backend separates fixture generation from the HTTP routes and tests scheduling and standings independently.",
    image: nasconCover,
    tech: ["Node.js", "Express", "PostgreSQL", "Redis", "Docker"],
    github: "https://github.com/SaifIsCoder/NasCON-2026",
    slug: "nascon-2026",
  },
  {
    title: "Diabetic Retinopathy Detection",
    description:
      "A computer vision research project that classifies retinal photographs into five diabetic retinopathy severity levels.",
    longDescription:
      "This academic project explores retinal image classification using the DDR dataset. A Flask API runs a DenseNet-121 model to predict one of five ordered severity categories.\n\nThe API checks each upload before classification. Pillow checks the file and image format, then Gemini evaluates whether the image shows the retina. The project is an academic prototype.",
    features: [
      "Image format and dimension checks with Pillow",
      "Gemini validation of retinal photographs",
      "Five-category classification with DenseNet-121",
      "Dockerized Flask inference API",
    ],
    challenges:
      "A valid image file can still contain an unrelated photograph. The API separates file checks from image content checks and rejects uncertain inputs before classification.",
    image: retinopathyCover,
    tech: ["Python", "TensorFlow", "DenseNet-121", "Flask", "Gemini API"],
    github: "https://github.com/SaifIsCoder/diabetic",
    slug: "diabetic-retinopathy-detection",
  },
  {
    title: "Wanderlogue",
    description:
      "A travel journal for sharing stories and discovering destinations by region.",
    longDescription:
      "Readers can start with a destination or explore stories from other travelers. A continent filter narrows the gallery, and a featured destination gives each region a visual starting point.",
    image: wanderlogueCover,
    tech: ["React", "TypeScript", "Vite", "Tailwind CSS"],
    live: "https://wanderlogue-murex.vercel.app",
    slug: "wanderlogue",
  },
  {
    title: "SlideX",
    description:
      "A presentation tool that turns an outline into slides you can preview and save.",
    longDescription:
      "The editor pairs notes with a slide preview so writers can check how their outline reads as a presentation. A sample deck shows how to structure a first draft.",
    image: slideXCover,
    tech: ["Next.js", "React", "Tailwind CSS"],
    live: "https://slide-x-xi.vercel.app",
    slug: "slide-x",
  },
  {
    title: "GrowFree",
    description:
      "An agency website that helps startups compare web, mobile and blockchain development services.",
    longDescription:
      "Visitors can browse the development process, read articles on deployment and maintenance, and request a quote from the main navigation.",
    image: growFreeCover,
    tech: ["React", "Vite", "React Router", "Tailwind CSS"],
    live: "https://grow-free.vercel.app",
    slug: "grow-free",
  },
  {
    title: "Forma",
    description:
      "A digital agency site that brings services, pricing and project inquiries together on one page.",
    longDescription:
      "The navigation takes visitors straight to features, pricing or common questions. A project inquiry button stays within reach as they compare options.",
    image: formaCover,
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    live: "https://forma-eight-opal.vercel.app",
    slug: "forma",
  },
  {
    title: "Personal Portfolio",
    description:
      "An earlier version of my portfolio featuring selected web projects and work experience.",
    longDescription:
      "I placed project previews and experience on a single page so visitors could scan my work, open my résumé or reach me through my professional profiles.",
    image: personalPortfolioCover,
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Lenis"],
    live: "https://saiflyn.vercel.app",
    slug: "personal-portfolio",
  },
  {
    title: "GoCart",
    description:
      "An electronics storefront with product search, category browsing and a shopping cart.",
    longDescription:
      "Shoppers can follow a promotion from the homepage or browse the full catalog. Product cards pair photos with prices and ratings to make comparisons easier.",
    image: gocartE3jvCover,
    tech: ["Next.js", "React", "Redux Toolkit", "Firebase"],
    live: "https://gocart-e3jv.vercel.app",
    slug: "gocart",
  },
  {
    title: "Basebolt Marketing",
    description:
      "The product website for Basebolt, a SaaS starter with authentication, billing and team management.",
    longDescription:
      "The homepage puts the installation command alongside the supported integrations. Developers can review pricing and open the documentation before starting a project.",
    image: baseboltMarketingCover,
    tech: ["Next.js", "TypeScript", "Supabase", "Framer Motion"],
    live: "https://basebolt.vercel.app",
    slug: "basebolt-marketing",
  },
];
