export type Role = "student" | "teacher";

export interface BasePerson {
  id: string;
  fullName: string;
  email: string;
}

export interface Student extends BasePerson {
  role: "student";
  gradeLevel: string;
  enrolledCourseIds: string[];
}

export interface Teacher extends BasePerson{
  role: "teacher";
  department: string;
  assignedCourseIds: string[];
}

export type Person = Student | Teacher;

export interface Course {
  id: string;
  code: string;
  title: string;
  teacherId: string;
  credits: number;
}