export function normalizeTask(input) {
  const title = String(input?.title || "").trim();
  if (title.length < 5) return { ok: false, error: "title too short" };
  const tags = Array.isArray(input.tags) ? input.tags.map(String).filter(Boolean).slice(0, 5) : [];
  return { ok: true, task: { title, tags, done: false } };
}

export function completeTask(task) {
  if (!task || typeof task !== "object") return { ok: false, error: "task required" };
  return { ok: true, task: { ...task, done: true } };
}
