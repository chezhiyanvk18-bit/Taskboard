"use client";
import Link from "next/link";
import { useState } from "react";
import { useStore } from "@/lib/store";

export default function Projects() {
  const { projects, save, remove } = useStore();
  const empty = { name: "", description: "" };
  const [v, setV] = useState(empty);
  const submit = (e) => {
    e.preventDefault();
    if (!v.name.trim()) return;
    save("projects", v);
    setV(empty);
  };
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Projects</h1>
      <form onSubmit={submit} className="card flex flex-wrap gap-2">
        {["name", "description"].map((k) => (
          <input key={k} aria-label={k} placeholder={`Project ${k}`} className="field sm:!w-72"
            value={v[k]} onChange={(e) => setV({ ...v, [k]: e.target.value })} />
        ))}
        <button className="btn">{v.id ? "Save project" : "Create project"}</button>
      </form>
      {!projects.length && <p>Create your first project above.</p>}
      <ul className="grid gap-4 sm:grid-cols-2">
        {projects.map((p) => (
          <li key={p.id} className="card space-y-2">
            <Link href={`/project?id=${p.id}`} className="text-lg font-semibold">{p.name}</Link>
            <p className="text-sm">{p.description}</p>
            <div className="flex gap-3">
              <Link href={`/project?id=${p.id}`} className="link">View tasks</Link>
              <button className="link" onClick={() => setV(p)}>Edit</button>
              <button className="link" onClick={() => {
                if (confirm(`Delete "${p.name}" and its tasks?`)) { remove("projects", p.id); setV(empty); }
              }}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
