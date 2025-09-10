import { create } from "zustand";

type Course = {
  id: number;
  code: string;
  nameTH: string;
  nameEN: string;
  credit: number;
  teacher: string;
  grade: string;
};

type CourseStore = {
  courses: Course[];
  dropped: Course[];
  addCourse: (c: Course) => void;
  dropCourse: (id: number) => void;
  gpa: () => number;
};

export const useCourseStore = create<CourseStore>((set, get) => ({
  courses: [],
  dropped: [],
  addCourse: (c) => set((s) => ({ courses: [...s.courses, c] })),
  dropCourse: (id) =>
    set((s) => {
      const course = s.courses.find((c) => c.id === id);
      return course
        ? {
            courses: s.courses.filter((c) => c.id !== id),
            dropped: [...s.dropped, course],
          }
        : s;
    }),
  gpa: () => {
    const { courses } = get();
    if (courses.length === 0) return 0;
    const gradeMap: Record<string, number> = { A: 4, B: 3, C: 2, D: 1, F: 0 };
    const totalCredits = courses.reduce((sum, c) => sum + c.credit, 0);
    const totalPoints = courses.reduce(
      (sum, c) => sum + (gradeMap[c.grade] ?? 0) * c.credit,
      0
    );
    return totalPoints / totalCredits;
  },
}));
