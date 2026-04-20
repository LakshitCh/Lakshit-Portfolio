import {
  fallbackProfile,
  fallbackSkills,
  fallbackProjects,
  fallbackActivities,
} from "@/lib/data";
import ClientPage from "./client-page";

// try fetching from supabase, fall back to local data if not configured
async function getData() {
  // if supabase env vars aren't set yet, use fallback data
  if (
    !process.env.NEXT_PUBLIC_SUPABASE_URL ||
    !process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  ) {
    return {
      profile: fallbackProfile,
      skills: fallbackSkills,
      projects: fallbackProjects,
      activities: fallbackActivities,
    };
  }

  try {
    const { createClient } = await import("@/lib/supabase/server");
    const supabase = await createClient();

    const [profileRes, skillsRes, projectsRes, activitiesRes] = await Promise.all([
      supabase.from("profile").select("*").single(),
      supabase.from("skills").select("*").order("display_order"),
      supabase.from("projects").select("*").order("display_order"),
      supabase.from("activities").select("*").order("display_order"),
    ]);

    return {
      profile: profileRes.data || fallbackProfile,
      skills: skillsRes.data || fallbackSkills,
      projects: projectsRes.data || fallbackProjects,
      activities: activitiesRes.data || fallbackActivities,
    };
  } catch {
    // supabase not set up yet, use fallback
    return {
      profile: fallbackProfile,
      skills: fallbackSkills,
      projects: fallbackProjects,
      activities: fallbackActivities,
    };
  }
}

export default async function Home() {
  const { profile, skills, projects, activities } = await getData();

  return (
    <ClientPage
      profile={profile}
      skills={skills}
      projects={projects}
      activities={activities}
    />
  );
}
