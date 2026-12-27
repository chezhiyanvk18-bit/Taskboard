export const STATUSES = ["To Do", "In Progress", "Completed"];
export const PRIORITIES = ["Low", "Medium", "High"];
export const filterTasks = (tasks, { q = "", status = "", priority = "" }) =>
  tasks.filter(
    (t) =>
      t.title.toLowerCase().includes(q.trim().toLowerCase()) &&
      (!status || t.status === status) &&
      (!priority || t.priority === priority)
  );
