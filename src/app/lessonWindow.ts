/** Lesson lists show a short window: the last taught lesson and the next two. "Show all" reveals the rest. */
export const LESSON_WINDOW = 3;

export function lessonWindow<T extends { status: string }>(lessons: T[], all: boolean): T[] {
  if (all || lessons.length <= LESSON_WINDOW) return lessons;
  const next = lessons.findIndex((l) => l.status === 'scheduled');
  const start = next < 0 ? lessons.length - LESSON_WINDOW : Math.max(0, Math.min(next - 1, lessons.length - LESSON_WINDOW));
  return lessons.slice(start, start + LESSON_WINDOW);
}
