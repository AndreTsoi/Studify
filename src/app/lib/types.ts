export interface StudySession {
  id: string;
  courseId: string;
  date: string; // ISO string of local time at creation
  timezoneOffset: number; // minutes offset at creation time
  duration: number; // minutes
  type: string;
  rating: number; // 1-5
  notes?: string;
  createdAt: string;
}

export interface Exam {
  id: string;
  courseId: string;
  name: string;
  type: 'Quiz' | 'Assignment' | 'Test' | 'Project' | 'Midterm' | 'Final';
  date: string;
  score?: number;
  maxScore?: number;
  weight: number; // percentage
  createdAt: string;
}

export interface Course {
  id: string;
  name: string;
  color: string;
  icon?: string; // base64
  studyTypes: string[];
  createdAt: string;
}

export interface AppData {
  courses: Course[];
  sessions: StudySession[];
  exams: Exam[];
}