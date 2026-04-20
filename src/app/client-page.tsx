"use client";

import CustomCursor from "@/components/layout/CustomCursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ParticleCanvas from "@/components/ui/ParticleCanvas";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ActivitiesSection from "@/components/sections/ActivitiesSection";
import ContactSection from "@/components/sections/ContactSection";

interface Props {
  profile: {
    name: string;
    tagline: string;
    bio: string;
    [key: string]: unknown;
  };
  skills: { name: string; category: string }[];
  projects: {
    id: string;
    title: string;
    slug: string;
    description: string;
    long_description?: string | null;
    image_url?: string | null;
    live_url?: string | null;
    github_url?: string | null;
    tech_stack: string[];
    is_featured: boolean;
    is_coming_soon: boolean;
  }[];
  activities: { name: string; role: string }[];
}

export default function ClientPage({ profile, skills, projects, activities }: Props) {
  return (
    <>
      <CustomCursor />
      <ParticleCanvas />
      <Navbar />
      <main>
        <HeroSection name={profile.name} tagline={profile.tagline} />
        <AboutSection bio={profile.bio} skills={skills} />
        <ProjectsSection projects={projects} />
        <ActivitiesSection activities={activities} />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
