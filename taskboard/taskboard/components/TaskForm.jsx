"use client";
import { useState } from "react";
import { STATUSES, PRIORITIES } from "@/lib/filter";
const blank = { title: "", description: "", priority: "Medium", dueDate: "", status: "To Do" };

export default function TaskForm({ task, onSave, onCancel }) {
  const [v, setV] = useState(task ?? blank);
  const bind = (name) => ({
    name, "aria-label": name, className: "field", value: v[name],
    onChange: (e) => setV({ ...v, [name]: e.target.value }),
  });
  const submit = (e) => {
    e.preventDefault();
    if (!v.title.trim()) return;
    onSave(v);
    setV(blank);
  };
  return (
    <form onSubmit={submit} className="card grid gap-2 sm:grid-cols-2">
      <input {...bind("title")} placeholder="Task title" required />
      <input {...bind("description")} placeholder="Description" />
      <select {...bind("priority")}>{PRIORITIES.map((p) => <option key={p}>{p}</option>)}</select>
      <select {...bind("status")}>{STATUSES.map((s) => <option key={s}>{s}</option>)}</select>
      <input type="date" {...bind("dueDate")} />
      <div className="flex gap-3">
        <button className="btn">{task ? "Save task" : "Add task"}</button>
        {task && <button type="button" className="link" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
