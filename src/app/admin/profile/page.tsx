"use client";

import { useEffect, useState } from "react";
import { Save, Loader2 } from "lucide-react";
import { getSupabase } from "@/lib/supabase/client";

interface Profile {
  id?: string;
  name: string;
  tagline: string;
  bio: string;
  email: string;
  linkedin: string;
  github: string;
  avatar_url: string;
  resume_url: string;
}

const empty: Profile = {
  name: "", tagline: "", bio: "", email: "",
  linkedin: "", github: "", avatar_url: "", resume_url: "",
};

export default function AdminProfilePage() {
  const [profile, setProfile] = useState<Profile>(empty);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const supabase = getSupabase();
    if (!supabase) { setLoading(false); return; }

    supabase.from("profile").select("*").single().then(({ data }) => {
      if (data) setProfile(data);
      setLoading(false);
    });
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    const supabase = getSupabase();
    if (!supabase) { setMsg("Supabase not configured"); return; }

    setSaving(true);
    setMsg("");

    const { id, ...updates } = profile;
    if (id) {
      const { error } = await supabase.from("profile").update(updates).eq("id", id);
      setMsg(error ? error.message : "Profile saved!");
    } else {
      const { error } = await supabase.from("profile").insert(updates);
      setMsg(error ? error.message : "Profile created!");
    }
    setSaving(false);
  };

  if (loading) return <p className="text-muted">Loading...</p>;

  const field = (label: string, key: keyof Profile, type = "text", multiline = false) => (
    <div key={key}>
      <label className="block text-sm text-muted mb-1">{label}</label>
      {multiline ? (
        <textarea
          value={(profile[key] as string) || ""}
          onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
          rows={4}
          className="w-full px-4 py-3 rounded-xl bg-surface border border-white/5 text-foreground placeholder:text-dim focus:outline-none focus:border-accent/40 transition-colors resize-none"
        />
      ) : (
        <input
          type={type}
          value={(profile[key] as string) || ""}
          onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
          className="w-full px-4 py-3 rounded-xl bg-surface border border-white/5 text-foreground placeholder:text-dim focus:outline-none focus:border-accent/40 transition-colors"
        />
      )}
    </div>
  );

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Edit Profile</h1>
      <form onSubmit={handleSave} className="max-w-2xl space-y-5">
        {field("Name", "name")}
        {field("Tagline", "tagline")}
        {field("Bio", "bio", "text", true)}
        {field("Email", "email", "email")}
        {field("LinkedIn URL", "linkedin", "url")}
        {field("GitHub URL", "github", "url")}
        {field("Avatar URL", "avatar_url", "url")}
        {field("Resume URL", "resume_url", "url")}

        {msg && (
          <p className={`text-sm ${msg.includes("saved") || msg.includes("created") ? "text-green-400" : "text-red-400"}`}>
            {msg}
          </p>
        )}

        <button
          type="submit"
          disabled={saving}
          className="flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-medium text-sm hover:shadow-[0_0_30px_rgba(63,81,255,0.4)] transition-all duration-300 disabled:opacity-50"
        >
          {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
          {saving ? "Saving..." : "Save Profile"}
        </button>
      </form>
    </div>
  );
}
