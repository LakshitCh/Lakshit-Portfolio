export default function AdminDashboard() {
  return (
    <div>
      <h1 className="text-2xl font-bold mb-2">Dashboard</h1>
      <p className="text-muted mb-8">Welcome back. Manage your portfolio content from here.</p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Profile", href: "/admin/profile", desc: "Edit your bio, tagline, and links" },
          { label: "Projects", href: "/admin/projects", desc: "Add, edit, or remove projects" },
          { label: "Skills", href: "/admin/skills", desc: "Manage your tech stack" },
          { label: "Activities", href: "/admin/activities", desc: "Update clubs and involvements" },
        ].map((card) => (
          <a
            key={card.href}
            href={card.href}
            className="glass glow-border rounded-xl p-5 block hover:border-accent/30 transition-all"
          >
            <h3 className="font-semibold mb-1">{card.label}</h3>
            <p className="text-dim text-sm">{card.desc}</p>
          </a>
        ))}
      </div>
    </div>
  );
}
