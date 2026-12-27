"use client";
import { memo } from "react";
import { STATUSES } from "@/lib/filter";
const tone = { Low: "bg-slate-200", Medium: "bg-amber-200", High: "bg-rose-200" };

function TaskCard({ task, onStatus, onEdit, onDelete }) {
  return (
    <article className="card space-y-2">
      <h3 className="font-semibold">{task.title}</h3>
      <p className="text-sm text-slate-600">{task.description}</p>
      <p className="text-sm">
        <span className={`rounded px-2 py-0.5 ${tone[task.priority]}`}>{task.priority}</span>{" "}
        {task.dueDate && `Due ${task.dueDate}`}
      </p>
      <select aria-label={`Status of ${task.title}`} className="field" value={task.status}
        onChange={(e) => onStatus(task, e.target.value)}>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <div className="flex gap-3">
        <button className="link" onClick={() => onEdit(task)}>Edit</button>
        <button className="link" onClick={() => onDelete(task)}>Delete</button>
      </div>
    </article>
  );
}
export default memo(TaskCard);
