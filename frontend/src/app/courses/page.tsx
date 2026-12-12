import courses from "@/data/courses.json";
import teachers from "@/data/teachers.json";
import type { Course, Teacher } from "@/Types";

export default function CoursesPage() {
  const typedCourses = courses as Course[];
  const typedTeachers = teachers as Teacher[];

  const teacherMap = new Map(
    typedTeachers.map((teacher) => [teacher.id, teacher.fullName])
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-900">Courses</h1>
        <p className="mt-1 text-sm text-slate-600">
          Available courses, assigned teachers, and credit values.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        {typedCourses.map((course) => {
          const instructorName =
            teacherMap.get(course.teacherId) ?? "Unassigned";

          return (
            <div
              key={course.id}
              className="rounded-lg border border-slate-200 bg-white p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {course.code} · {course.credits} Credits
              </p>
              <h2 className="mt-1 text-lg font-semibold text-slate-900">
                {course.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Instructor: <span className="font-medium">{instructorName}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}