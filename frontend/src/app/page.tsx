import Link from "next/link";
import students from "@/data/students.json";
import teachers from "@/data/teachers.json";
import courses from "@/data/courses.json";
import type { Student, Teacher, Course } from "@/types";

export default function HomePage() {
  const typedStudents = students as Student[];
  const typedTeachers = teachers as Teacher[];
  const typedCourses = courses as Course[];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">School Overview</h1>
        <p className="mt-1 text-slate-600">
          Browse students, teachers, and courses in the school directory.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Students</p>
          <p className="mt-1 text-2xl font-semibold">{typedStudents.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Teachers</p>
          <p className="mt-1 text-2xl font-semibold">{typedTeachers.length}</p>
        </div>
        <div className="rounded-lg border border-slate-200 bg-white p-5">
          <p className="text-sm text-slate-500">Courses</p>
          <p className="mt-1 text-2xl font-semibold">{typedCourses.length}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-3">
        <Link
          href="/people"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          View People Directory
        </Link>
        <Link
          href="/people/new"
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          Add New Person
        </Link>
        <Link
          href="/courses"
          className="rounded-md border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
        >
          View Courses
        </Link>
      </div>
    </div>
  );
}