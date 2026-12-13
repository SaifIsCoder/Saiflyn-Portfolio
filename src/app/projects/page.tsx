import Projects from "@/components/projects/project-comp";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects | Saif Ur Rehman",
  description: "Explore Saif Ur Rehman’s web and mobile apps, developer tools, sports league backend, and machine learning projects.",
};

const ProjectsPage = () => {
  return (
    <div className="mx-auto w-[90%] flex flex-col justify-center items-center">
      <Projects />
    </div>
  );
};

export default ProjectsPage;
