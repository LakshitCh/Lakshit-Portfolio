"use client";

import { useEffect, useState, useCallback } from "react";
import { Plus, Trash2, Loader2 } from "lucide-react";
import { getSupabase } from "@/lib/supabase/client";

interface Activity {
  id?: string;
  name: string;
  role: string;
  description: string;
  display_order: number;
}

export default function AdminActivitiesPage() {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [newName, setNewName] = useState("");
  const [newRole, setNewRole] = useState("Member");
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);

  const load = useCallback(async () => {
    const supabase = getSupabase();
    if (!supabase) { setLoading(false); return; }
    const { data } = await supabase.from("activities").select("*").order("display_order");
    if (data) setActivities(data);
    setLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;
    const supabase = getSupabase();
    if (!supabase) return;
    setAdding(true);

    const order = activities.length > 0 ? Math.max(...activities.map(a => a.display_order)) + 1 : 1;
    await supabase.from("activities").insert({
      name: newName.trim(),
      role: newRole.trim() || "Member",
      description: "",
      display_order: order,
    });

    setNewName("");
    setNewRole("Member");
    setAdding(false);
    await load();
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this activity?")) return;
    const supabase = getSupabase();
    if (!supabase) return;
    await supabase.from("activities").delete().eq("id", id);
    await load();
  };

  if (loading) return <p className="text-muted">Loading...</p>;

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">Activities & Clubs</h1>

      <form onSubmit={handleAdd} className="flex gap-3 mb-8 max-w-lg">
        <input value={newName} onChange={(e) => setNewName(e.target.value)} placeholder="Club or activity name..." required className="flex-1 px-4 py-2.5 rounded-xl bg-surface border border-white/5 text-foreground text-sm focus:outline-none focus:border-accent/40 transition-colors" />
        <input value={newRole} onChange={(e) => setNewRole(e.target.value)} placeholder="Role..." className="w-28 px-4 py-2.5 rounded-xl bg-surface border border-white/5 text-foreground text-sm focus:outline-none focus:border-accent/40 transition-colors" />
        <button type="submit" disabled={adding} className="flex items-center gap-1 px-4 py-2.5 rounded-xl bg-accent text-white text-sm hover:shadow-[0_0_20px_rgba(63,81,255,0.3)] transition-all disabled:opacity-50">
          {adding ? <Loader2 size={14} className="animate-spin" /> : <Plus size={14} />} Add
        </button>
      </form>

      {activities.length === 0 ? (
        <p className="text-muted">No activities yet.</p>
      ) : (
        <div className="space-y-3 max-w-lg">
          {activities.map((act) => (
            <div key={act.id} className="glass rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="font-medium text-sm">{act.name}</p>
                <p className="text-dim text-xs">{act.role}</p>
              </div>
              <button onClick={() => handleDelete(act.id!)} className="text-dim hover:text-red-400 transition-colors">
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
