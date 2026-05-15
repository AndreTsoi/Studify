import { AppData, Course, StudySession, Exam } from './types';

const KEY = 'study-tracker-data';

const defaultData: AppData = {
  courses: [],
  sessions: [],
  exams: [],
};

export function loadData(): AppData {
  if (typeof window === 'undefined') return defaultData;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return defaultData;
    return JSON.parse(raw);
  } catch {
    return defaultData;
  }
}

export function saveData(data: AppData): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEY, JSON.stringify(data));
}

export function getData(): AppData {
  return loadData();
}

// Courses
export function saveCourse(course: Course): void {
  const data = loadData();
  const idx = data.courses.findIndex(c => c.id === course.id);
  if (idx >= 0) data.courses[idx] = course;
  else data.courses.push(course);
  saveData(data);
}

export function deleteCourse(courseId: string): void {
  const data = loadData();
  data.courses = data.courses.filter(c => c.id !== courseId);
  data.sessions = data.sessions.filter(s => s.courseId !== courseId);
  data.exams = data.exams.filter(e => e.courseId !== courseId);
  saveData(data);
}

// Sessions
export function saveSession(session: StudySession): void {
  const data = loadData();
  const idx = data.sessions.findIndex(s => s.id === session.id);
  if (idx >= 0) data.sessions[idx] = session;
  else data.sessions.push(session);
  saveData(data);
}

export function deleteSession(sessionId: string): void {
  const data = loadData();
  data.sessions = data.sessions.filter(s => s.id !== sessionId);
  saveData(data);
}

// Exams
export function saveExam(exam: Exam): void {
  const data = loadData();
  const idx = data.exams.findIndex(e => e.id === exam.id);
  if (idx >= 0) data.exams[idx] = exam;
  else data.exams.push(exam);
  saveData(data);
}

export function deleteExam(examId: string): void {
  const data = loadData();
  data.exams = data.exams.filter(e => e.id !== examId);
  saveData(data);
}

// Helpers
export function generateId(): string {
  return crypto.randomUUID();
}

export function getLocalISOString(): string {
  const now = new Date();
  const offset = now.getTimezoneOffset();
  const local = new Date(now.getTime() - offset * 60000);
  return local.toISOString().slice(0, 19);
}

export function getTimezoneOffset(): number {
  return new Date().getTimezoneOffset();
}

export function formatDisplayDate(isoString: string): string {
  const date = new Date(isoString);
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function formatDuration(minutes: number): string {
  if (minutes < 60) return `${minutes}m`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

export function calculateGrade(exams: Exam[]): number | null {
  const graded = exams.filter(e => e.score !== undefined && e.maxScore !== undefined && e.maxScore > 0);
  if (graded.length === 0) return null;
  const totalWeight = graded.reduce((sum, e) => sum + e.weight, 0);
  if (totalWeight === 0) return null;
  const weighted = graded.reduce((sum, e) => {
    const pct = (e.score! / e.maxScore!) * 100;
    return sum + pct * e.weight;
  }, 0);
  return weighted / totalWeight;
}