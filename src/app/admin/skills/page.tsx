"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { getSupabase } from "@/lib/supabase/client";

interface Skill {
  id?: string;
  name: string;
  category: string;
  display_order: number;
}

const categories = ["language", "framework", "tool", "hardware"];

export default function AdminSkillsPage() {
  const [skills, setSkills] = useState<Skill[]>([]);
  const [newName, setNewName] = useState("");
  const [newCat, setNewCat] = useState("language");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const load = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) { setLoading(false); return; }
    const { data } = await supabase.from("skills").select("*").order("display_order");
    if (data) setSkills(data);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const supabase = getSupabase();
    if (!supabase) return;
    setAdding(true);

    const order = skills.length > 0 ? Math.max(...skills.map(s => s.display_order)) + 1 : 1;
    await supabase.from("skills").insert({ name: newName.trim(), category: newCat, display_order: order });
    setNewName("");
    setAdding(false);
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this skill?")) return;
    const supabase = getSupabase();
    if (!supabase) return;
    await supabase.from("skills").delete().eq("id", id);
    await load();
  };

  const handleCategoryChange = async (id: string, category: string) => {
    const supabase = getSupabase();
    if (!supabase) return;
    await supabase.from("skills").update({ category }).eq("id", id);
    await load();
  };

  if (loading) return <p className="text-muted">Loading...</p>;

  const grouped = categories.map(cat => ({
    cat,
    label: cat === "language" ? "Languages" : cat === "framework" ? "Frameworks" : cat === "tool" ? "Tools" : "Hardware",
    items: skills.filter(s => s.category === cat),
  }));

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Skills</h1>

      <form onSubmit={handleAdd} className="flex gap-3 mb-8 max-w-lg">
        <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Skill name..." required className="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-white/5 text-foreground text-sm focus:outline-none focus:border-accent/40 transition-colors" />
        <select value={newCat} onChange={(e) => setNewCat(e.target.value)} className="px-3 py-2.5 rounded-xl bg-surface border border-white/5 text-foreground text-sm focus:outline-none focus:border-accent/40 transition-colors">
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <button type="submit" disabled={adding} className="flex items-center gap-1 px-4 py-2.5 rounded-xl bg-accent text-white text-sm hover:shadow-[0_0_20px_rgba(63,81,255,0.3)] transition-all disabled:opacity-50">
          {adding ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />} Add
        </button>
      </form>

      <div className="space-y-8">
        {grouped.map(group => (
          <div key={group.cat}>
            <h2 className="text-sm text-dim uppercase tracking-widest mb-3">{group.label}</h2>
            {group.items.length === 0 ? (
              <p className="text-dim text-sm">No skills in this category.</p>
            ) : (
              <div className="flex flex-wrap gap-2">
                {group.items.map(skill => (
                  <div key={skill.id} className="flex items-center gap-2 px-3 py-1.5 rounded-lg glass text-sm group">
                    <span>{skill.name}</span>
                    <select value={skill.category} onChange={(e) => handleCategoryChange(skill.id!, e.target.value)} className="bg-transparent text-dim text-xs focus:outline-none cursor-pointer opacity-0 group-hover:opacity-100 transition-opacity">
                      {categories.map(c => <option key={c} value={c} className="bg-[var(--bg-surface)]">{c}</option>)}
                    </select>
                    <button onClick={() => handleDelete(skill.id!)} className="text-dim hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100">
                      <Trash2 size={12} />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
