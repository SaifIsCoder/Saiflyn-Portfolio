"use client";
import TechIcon from "@/components/tech-icon";

import { useRef } from "react";
import { motion, useInView } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Monitor, Smartphone } from "lucide-react";
import { FiGithub as Github } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import unimateCover from "../../../public/unimate.svg";
import vetopiaCover from "../../../public/vetopia.svg";
import baseboltCover from "../../../public/basebolt.svg";

const projects = [
  {
    title: "Vetopia",
    category: "Mobile app",
    icon: Smartphone,
    description:
      "Pet owners can find a vet, book an appointment, and share health records during a video call.",
    image: vetopiaCover,
    tags: ["React Native", "Expo", "LiveKit"],
    github: "https://github.com/SaifIsCoder/vetopia",
  },
  {
    title: "uniMate",
    category: "Web dashboard",
    icon: Monitor,
    description:
      "Teachers and administrators can record attendance and manage academic records that sync with the student app.",
    image: unimateCover,
    tags: ["Next.js", "React", "TypeScript"],
    github: "https://github.com/SaifIsCoder/unimate-web-frontend",
  },
  {
    title: "Basebolt",
    category: "Website",
    icon: Monitor,
    description:
      "Developers can explore the SaaS starter, compare pricing, and follow the setup guide to launch a Next.js app.",
    image: baseboltCover,
    tags: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/SaifIsCoder/basebolt-marketing",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  return (
    <section className="py-16 md:py-24">
      <div className="container px-4 md:px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.5 }}
          className="space-y-12"
        >
          {/* Section Header */}
          <div className="space-y-4 text-center">
            <h2 className="text-3xl font-heading font-bold tracking-tight sm:text-4xl">
              Featured Projects
            </h2>
            <p className="max-w-[700px] mx-auto text-muted-foreground">
              A mobile app for pet owners, a university dashboard, and a website for developers.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project, index) => (
              <motion.div
                key={project.github}
                initial={{ opacity: 0, y: 20 }}
                animate={
                  isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }
                }
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <ProjectCard project={project} />
              </motion.div>
            ))}
          </div>

          {/* View All Button */}
          <div className="flex justify-center mt-8">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button asChild>
                <Link href="/projects">View All Projects</Link>
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

type Project = (typeof projects)[number];

function ProjectCard({ project }: { project: Project }) {
  return (
    <motion.a
      whileHover={{ y: -5 }}
      href={project.github}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`View ${project.title} on GitHub`}
      className="group relative flex h-full flex-col overflow-hidden rounded-xl border bg-background shadow-md transition-shadow hover:shadow-lg focus-visible:ring-2 focus-visible:ring-ring"
    >
      {/* Creative card design with diagonal split */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-primary/10 z-0" />
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-[100px] z-0" />
      <div className="absolute bottom-0 left-0 w-16 h-16 bg-primary/5 rounded-tr-[50px] z-0" />

      {/* Project Image with creative overlay */}
      <div className="aspect-video shrink-0 overflow-hidden relative">
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
        <motion.div whileHover={{ scale: 1.05 }} transition={{ duration: 0.3 }}>
          <Image
            src={project.image}
            alt=""
            className="h-auto w-full transition-transform"
          />
        </motion.div>

        {/* Floating badge */}
        <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium z-20 border">
          <project.icon aria-hidden="true" className="size-3.5" />
          {project.category}
        </div>
      </div>

      {/* Project Content */}
      <div className="relative z-10 flex flex-1 flex-col gap-4 p-6">
        <div className="flex items-start justify-between">
          <h3 className="text-xl font-bold">{project.title}</h3>
          <motion.div
            className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center"
            whileHover={{ rotate: 360 }}
          >
            <ExternalLink className="h-4 w-4" />
          </motion.div>
        </div>
        <p className="text-sm text-muted-foreground">{project.description}</p>

        {/* Tags */}
        <div className="mt-auto flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <Badge
              key={tag}
              variant="outline"
              className="bg-background border-primary/20 flex items-center gap-1"
            >
              <TechIcon name={tag} />
              {tag}
            </Badge>
          ))}
        </div>

        <span className="inline-flex items-center gap-1.5 pt-2 text-sm text-muted-foreground group-hover:text-foreground">
          <Github aria-hidden="true" className="size-4" />
          View on GitHub
        </span>
      </div>
    </motion.a>
  );
}
