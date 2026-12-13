export interface ProjectItem {
  title: string;
  description: string;
  image: string;
  tech: string[];
  github?: string;
  live?: string;
  slug: string;
  longDescription?: string;
  features?: string[];
  challenges?: string;
  images?: string[];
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
    image:
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800",
    images: [
      "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?auto=format&fit=crop&w=800",
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800",
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800",
    ],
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
    image:
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800",
    images: [
      "https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800",
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800",
    ],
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
    image:
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800",
    images: [
      "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=800",
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=800",
      "https://images.unsplash.com/photo-1500673922987-e212871fec22?auto=format&fit=crop&w=800",
    ],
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
    image: "/basebolt.svg",
    images: ["/basebolt.svg"],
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
    image: "/nascon.svg",
    images: ["/nascon.svg"],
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
    image: "/retinopathy.svg",
    images: ["/retinopathy.svg"],
    tech: ["Python", "TensorFlow", "DenseNet-121", "Flask", "Gemini API"],
    github: "https://github.com/SaifIsCoder/diabetic",
    slug: "diabetic-retinopathy-detection",
  },
];
