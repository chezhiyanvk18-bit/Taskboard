import { afterEach, expect, test, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import TaskForm from "@/components/TaskForm";
import TaskCard from "@/components/TaskCard";
import { filterTasks } from "@/lib/filter";
afterEach(cleanup);
const task = { id: "1", title: "Write report", priority: "High", status: "To Do" };

test("form saves a titled task", () => {
  const onSave = vi.fn();
  render(<TaskForm onSave={onSave} />);
  fireEvent.change(screen.getByLabelText("title"), { target: { value: "Demo" } });
  fireEvent.click(screen.getByText("Add task"));
  expect(onSave).toHaveBeenCalledWith(expect.objectContaining({ title: "Demo" }));
});

test("card reports status changes", () => {
  const onStatus = vi.fn();
  render(<TaskCard task={task} onStatus={onStatus} />);
  fireEvent.change(screen.getByLabelText("Status of Write report"), { target: { value: "Completed" } });
  expect(onStatus).toHaveBeenCalledWith(task, "Completed");
});

test("filters by title and priority", () => {
  expect(filterTasks([task], { q: "rep", priority: "High" })).toHaveLength(1);
  expect(filterTasks([task], { priority: "Low" })).toHaveLength(0);
});
