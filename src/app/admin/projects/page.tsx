"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Save, Loader2 } from "lucide-react";
import { getSupabase } from "@/lib/supabase/client";

interface Project {
  id?: string;
  title: string;
  slug: string;
  description: string;
  long_description: string;
  image_url: string;
  live_url: string;
  github_url: string;
  tech_stack: string[];
  is_featured: boolean;
  is_coming_soon: boolean;
  display_order: number;
}

const blank: Project = {
  title: "", slug: "", description: "", long_description: "",
  image_url: "", live_url: "", github_url: "",
  tech_stack: [], is_featured: false, is_coming_soon: false, display_order: 0,
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [techInput, setTechInput] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const load = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) { setLoading(false); return; }
    const { data } = await supabase.from("projects").select("*").order("display_order");
    if (data) setProjects(data);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    const supabase = getSupabase();
    if (!supabase) return;

    setSaving(true);
    setMsg("");
    const { id, ...rest } = editing;

    if (id) {
      const { error } = await supabase.from("projects").update(rest).eq("id", id);
      setMsg(error ? error.message : "Saved!");
    } else {
      const { error } = await supabase.from("projects").insert(rest);
      setMsg(error ? error.message : "Created!");
    }
    setSaving(false);
    await load();
    setEditing(null);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this project?")) return;
    const supabase = getSupabase();
    if (!supabase) return;
    await supabase.from("projects").delete().eq("id", id);
    await load();
  };

  const addTech = () => {
    if (!editing || !techInput.trim()) return;
    setEditing({ ...editing, tech_stack: [...editing.tech_stack, techInput.trim()] });
    setTechInput("");
  };

  const removeTech = (i: number) => {
    if (!editing) return;
    setEditing({ ...editing, tech_stack: editing.tech_stack.filter((_, idx) => idx !== i) });
  };

  const setTitle = (title: string) => {
    if (!editing) return;
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    setEditing({ ...editing, title, slug });
  };

  if (loading) return <p className="text-muted">Loading...</p>;

  if (editing) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold">{editing.id ? "Edit" : "New"} Project</h1>
          <button onClick={() => setEditing(null)} className="text-sm text-muted hover:text-foreground">← Back</button>
        </div>

        <form onSubmit={handleSave} className="max-w-2xl space-y-5">
          <div>
            <label className="block text-sm text-muted mb-1">Title</label>
            <input value={editing.title} onChange={(e) => setTitle(e.target.value)} required className="w-full px-4 py-3 rounded-xl bg-surface border border-white/5 text-foreground focus:outline-none focus:border-accent/40 transition-colors" />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Slug</label>
            <input value={editing.slug} onChange={(e) => setEditing({ ...editing, slug: e.target.value })} required className="w-full px-4 py-3 rounded-xl bg-surface border border-white/5 text-foreground focus:outline-none focus:border-accent/40 transition-colors" />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Description</label>
            <textarea value={editing.description} onChange={(e) => setEditing({ ...editing, description: e.target.value })} rows={3} className="w-full px-4 py-3 rounded-xl bg-surface border border-white/5 text-foreground focus:outline-none focus:border-accent/40 transition-colors resize-none" />
          </div>
          <div>
            <label className="block text-sm text-muted mb-1">Image URL</label>
            <input value={editing.image_url} onChange={(e) => setEditing({ ...editing, image_url: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-surface border border-white/5 text-foreground focus:outline-none focus:border-accent/40 transition-colors" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-muted mb-1">Live URL</label>
              <input value={editing.live_url} onChange={(e) => setEditing({ ...editing, live_url: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-surface border border-white/5 text-foreground focus:outline-none focus:border-accent/40 transition-colors" />
            </div>
            <div>
              <label className="block text-sm text-muted mb-1">GitHub URL</label>
              <input value={editing.github_url} onChange={(e) => setEditing({ ...editing, github_url: e.target.value })} className="w-full px-4 py-3 rounded-xl bg-surface border border-white/5 text-foreground focus:outline-none focus:border-accent/40 transition-colors" />
            </div>
          </div>

          <div>
            <label className="block text-sm text-muted mb-1">Tech Stack</label>
            <div className="flex flex-wrap gap-2 mb-2">
              {editing.tech_stack.map((t, i) => (
                <span key={i} className="flex items-center gap-1 text-xs px-3 py-1 rounded-full bg-accent/10 text-accent border border-accent/20">
                  {t}
                  <button type="button" onClick={() => removeTech(i)} className="hover:text-red-400">×</button>
                </span>
              ))}
            </div>
            <div className="flex gap-2">
              <input value={techInput} onChange={(e) => setTechInput(e.target.value)} onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); addTech(); } }} placeholder="Add tech..." className="flex-1 px-4 py-2 rounded-xl bg-surface border border-white/5 text-foreground text-sm focus:outline-none focus:border-accent/40 transition-colors" />
              <button type="button" onClick={addTech} className="px-3 py-2 rounded-xl bg-accent/10 text-accent text-sm hover:bg-accent/20 transition-colors">Add</button>
            </div>
          </div>

          <div className="flex gap-6">
            <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
              <input type="checkbox" checked={editing.is_featured} onChange={(e) => setEditing({ ...editing, is_featured: e.target.checked })} className="accent-[var(--accent)]" />
              Featured
            </label>
            <label className="flex items-center gap-2 text-sm text-muted cursor-pointer">
              <input type="checkbox" checked={editing.is_coming_soon} onChange={(e) => setEditing({ ...editing, is_coming_soon: e.target.checked })} className="accent-[var(--accent)]" />
              Coming Soon
            </label>
          </div>

          <div>
            <label className="block text-sm text-muted mb-1">Display Order</label>
            <input type="number" value={editing.display_order} onChange={(e) => setEditing({ ...editing, display_order: parseInt(e.target.value) || 0 })} className="w-24 px-4 py-3 rounded-xl bg-surface border border-white/5 text-foreground focus:outline-none focus:border-accent/40 transition-colors" />
          </div>

          {msg && <p className={`text-sm ${msg.includes("Saved") || msg.includes("Created") ? "text-green-400" : "text-red-400"}`}>{msg}</p>}

          <button type="submit" disabled={saving} className="flex items-center gap-2 px-6 py-3 rounded-xl bg-accent text-white font-medium text-sm hover:shadow-[0_0_30px_rgba(63,81,255,0.4)] transition-all duration-300 disabled:opacity-50">
            {saving ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />}
            {saving ? "Saving..." : "Save Project"}
          </button>
        </form>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold">Projects</h1>
        <button onClick={() => setEditing({ ...blank })} className="flex items-center gap-2 px-4 py-2 rounded-xl bg-accent text-white text-sm hover:shadow-[0_0_20px_rgba(63,81,255,0.3)] transition-all">
          <Plus size={16} /> New Project
        </button>
      </div>

      {projects.length === 0 ? (
        <p className="text-muted">No projects yet. Create your first one!</p>
      ) : (
        <div className="space-y-3">
          {projects.map((p) => (
            <div key={p.id} className="glass rounded-xl p-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div>
                  <h3 className="font-medium">{p.title}</h3>
                  <p className="text-dim text-sm">{p.description?.slice(0, 60)}...</p>
                </div>
                {p.is_featured && <span className="text-xs px-2 py-0.5 rounded bg-accent/10 text-accent">Featured</span>}
                {p.is_coming_soon && <span className="text-xs px-2 py-0.5 rounded bg-yellow-500/10 text-yellow-400">Soon</span>}
              </div>
              <div className="flex gap-2">
                <button onClick={() => setEditing(p)} className="px-3 py-1.5 rounded-lg text-sm text-muted hover:text-foreground hover:bg-white/5 transition-all">Edit</button>
                <button onClick={() => handleDelete(p.id!)} className="px-3 py-1.5 rounded-lg text-sm text-muted hover:text-red-400 hover:bg-red-400/5 transition-all"><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
