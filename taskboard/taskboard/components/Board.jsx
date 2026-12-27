"use client";
import dynamic from "next/dynamic";
import { useCallback, useMemo, useState } from "react";
import { useStore } from "@/lib/store";
import { STATUSES, PRIORITIES, filterTasks } from "@/lib/filter";
import TaskCard from "./TaskCard";
const TaskForm = dynamic(() => import("./TaskForm"), { loading: () => <p>Loading form…</p> });

export default function Board({ id }) {
  const { projects, tasks, save, remove } = useStore();
  const [f, setF] = useState({ q: "", status: "", priority: "" });
  const [editing, setEditing] = useState(null);
  const shown = useMemo(() => filterTasks(tasks.filter((t) => t.projectId === id), f), [tasks, id, f]);
  const onStatus = useCallback((t, status) => save("tasks", { ...t, status }), []);
  const onDelete = useCallback((t) => confirm(`Delete "${t.title}"?`) && remove("tasks", t.id), []);
  const project = projects.find((p) => p.id === id);
  if (!project) return <p>Project not found.</p>;

  const pick = (name, label, options) => (
    <select aria-label={label} className="field" value={f[name]}
      onChange={(e) => setF({ ...f, [name]: e.target.value })}>
      <option value="">{label}</option>
      {options.map((o) => <option key={o}>{o}</option>)}
    </select>
  );
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">{project.name}</h1>
      <TaskForm key={editing?.id ?? "new"} task={editing} onCancel={() => setEditing(null)}
        onSave={(t) => { save("tasks", { ...t, projectId: id }); setEditing(null); }} />
      <div className="grid gap-2 sm:grid-cols-3">
        <input aria-label="Search tasks" placeholder="Search by title" className="field"
          value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} />
        {pick("status", "All statuses", STATUSES)}
        {pick("priority", "All priorities", PRIORITIES)}
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {STATUSES.map((s) => (
          <section key={s} className="space-y-2">
            <h2 className="font-semibold">{s} ({shown.filter((t) => t.status === s).length})</h2>
            {shown.filter((t) => t.status === s).map((t) => (
              <TaskCard key={t.id} task={t} onStatus={onStatus} onEdit={setEditing} onDelete={onDelete} />
            ))}
          </section>
        ))}
      </div>
    </div>
  );
}
