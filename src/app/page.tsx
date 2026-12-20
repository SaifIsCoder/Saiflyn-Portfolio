import Activity from "@/components/home/activity";
import BottomHero from "@/components/home/bottom-hero";
import ContactSection from "@/components/home/contact-section";
import Hero from "@/components/home/hero";
import Projects from "@/components/home/projects";
import WorkExperience from "@/components/home/work-experience";
import { Metadata } from "next";

export const revalidate = 21600;

export const metadata: Metadata = {
  title: "Saif Ur Rehman | Web & Mobile Developer",
  description: "Explore Saif Ur Rehman’s web and mobile projects, from academic scheduling to veterinary care.",
};

export default function Home() {
  return (
    <>
      <main className="w-full lg:w-[90%] mx-auto flex flex-col justify-center items-center">
        <Hero />
        <WorkExperience />
        <Projects />
        <BottomHero />
        <Activity />
        <ContactSection />
      </main>
    </>
  );
}
