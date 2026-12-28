"use client";
import Link from "next/link";
import { useStore } from "@/lib/store";
const done = (list) => list.filter((t) => t.status === "Completed").length;

export default function Dashboard() {
  const { projects, tasks } = useStore();
  const stats = [["Projects", projects.length], ["Total tasks", tasks.length],
    ["Completed", done(tasks)], ["Pending", tasks.length - done(tasks)]];
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        {stats.map(([label, n]) => (
          <div key={label} className="card"><p>{label}</p><p className="text-3xl font-bold">{n}</p></div>
        ))}
      </div>
      {!projects.length && <Link href="/projects" className="btn inline-block">Create a project</Link>}
      {projects.map((p) => {
        const list = tasks.filter((t) => t.projectId === p.id);
        return (
          <Link key={p.id} href={`/project?id=${p.id}`} className="card block">
            <b>{p.name}</b>: {done(list)} of {list.length} tasks completed
            <progress className="block w-full" value={done(list)} max={list.length || 1} />
          </Link>
        );
      })}
    </div>
  );
}
