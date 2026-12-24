import TechIcon from "@/components/tech-icon";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Link2 } from "lucide-react";
import { FiGithub as Github } from "react-icons/fi";
import type { ProjectItem } from "@/utilities/data";

const ProjectDetail = ({ project }: { project: ProjectItem }) => {
  const images = project.images ?? [project.image];

  return (
    <section className="py-25">
      <div className="container mx-auto">
        <Button asChild variant="ghost" className="mb-6 -ml-3">
          <Link href="/projects">
            <span className="flex items-center gap-2">
              <ArrowLeft />
              Back to Projects
            </span>
          </Link>
        </Button>
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          {project.title}
        </h1>
        <p className="text-lg text-muted-foreground mb-8 max-w-2xl">
          {project.description}
        </p>
        <div className="flex flex-wrap gap-3 mb-8">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 bg-secondary dark:bg-accent text-sm rounded-full"
            >
              <TechIcon name={tech} />
              {tech}
            </span>
          ))}
        </div>
        <div className="flex flex-wrap gap-4 mb-12">
          {project.github && (
            <Button asChild variant="outline" className="gap-2">
              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* GitHub icon */}
                GitHub Repository
              </Link>
            </Button>
          )}
          {project.repositories?.map((repo) => (
            <Button key={repo.url} asChild variant="outline" className="gap-2">
              <Link href={repo.url} target="_blank" rel="noopener noreferrer">
                <Github aria-hidden="true" className="size-4" />
                {repo.title}
              </Link>
            </Button>
          ))}
          {project.live && (
            <Button asChild className="gap-2">
              <Link
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
              >
                {/* Link icon */}
                Visit Live Site
              </Link>
            </Button>
          )}
        </div>
        {images.length ? (
          <div className="mb-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {images.map((img, idx) => (
                <div
                  key={img.src}
                  className={`${
                    idx === 0 ? "md:col-span-2" : ""
                  } rounded-lg overflow-hidden shadow-sm`}
                >
                  <Image
                    src={img}
                    alt={`${project.title} illustration ${idx + 1}`}
                    loading={idx === 0 ? "eager" : "lazy"}
                    fetchPriority={idx === 0 ? "high" : "auto"}
                    className="h-auto w-full"
                  />
                </div>
              ))}
            </div>
          </div>
        ) : null}
        <div className="prose dark:prose-invert max-w-none">
          <h2 className="text-2xl font-bold mb-4">Overview</h2>
          {project.longDescription?.split("\n\n").map((para, i) => (
            <p key={i} className="mb-4">
              {para}
            </p>
          ))}

          {project.features?.length ? (
            <>
              <h2 className="text-2xl font-bold mt-8 mb-4">Key Features</h2>
              <ul className="space-y-2">
                {project.features.map((feat, i) => (
                  <li key={i} className="flex items-start">
                    <span className="mr-2 mt-1 inline-block h-1.5 w-1.5 rounded-full bg-primary"></span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : null}

          {project.challenges ? (
            <>
              <h2 className="text-2xl font-bold mt-8 mb-4">
                Challenges & Solutions
              </h2>
              <p>{project.challenges}</p>
            </>
          ) : null}
        </div>
        <Separator className="my-12" />
        <div className="flex justify-between items-center">
          <Button asChild variant="ghost">
            <Link href="/projects">
              <span className="flex items-center gap-2">
                {/* ArrowLeft icon */}
                <ArrowLeft />
                Back to Projects
              </span>
            </Link>
          </Button>

          <div className="flex space-x-4">
            {project.github && (
              <Link
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub repo"
              >
                {/* GitHub icon SVG */}
                <Github />
              </Link>
            )}
            {project.live && (
              <Link
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Live site"
              >
                <Link2 />
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetail;
