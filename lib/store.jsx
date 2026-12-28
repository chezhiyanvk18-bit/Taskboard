"use client";
import { createContext, useContext, useEffect, useState } from "react";
const Ctx = createContext(null);
export const useStore = () => useContext(Ctx);

export function StoreProvider({ children }) {
  const [data, setData] = useState({ projects: [], tasks: [] });
  const [ready, setReady] = useState(false);
  useEffect(() => {
    try {
      const saved = localStorage.getItem("taskboard");
      if (saved) setData(JSON.parse(saved));
    } catch {}
    setReady(true);
  }, []);
  useEffect(() => {
    if (ready) localStorage.setItem("taskboard", JSON.stringify(data));
  }, [data, ready]);

  // kind is "projects" or "tasks"
  const save = (kind, item) =>
    setData((d) => ({
      ...d,
      [kind]: item.id
        ? d[kind].map((x) => (x.id === item.id ? item : x))
        : [...d[kind], { ...item, id: crypto.randomUUID() }],
    }));
  const remove = (kind, id) =>
    setData((d) => ({
      projects: d.projects.filter((p) => p.id !== id),
      tasks: d.tasks.filter((t) => (kind === "tasks" ? t.id !== id : t.projectId !== id)),
    }));

  if (!ready) return <p>Loading…</p>;
  return <Ctx.Provider value={{ ...data, save, remove }}>{children}</Ctx.Provider>;
}
