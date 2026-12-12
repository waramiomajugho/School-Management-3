import Link from "next/link";
import students from "@/data/students.json";
import teachers from "@/data/teachers.json";
import type { Student, Teacher, Person } from "@/Types";

interface PersonDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function PersonDetailPage({ params }: PersonDetailPageProps) {
  const { id } = await params;

  const typedStudents = students as Student[];
  const typedTeachers = teachers as Teacher[];
  const people: Person[] = [...typedStudents, ...typedTeachers];

  const person = people.find((item) => item.id === id);

  if (!person) {
    return (
      <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-6">
        <h1 className="text-xl font-bold text-slate-900">Person Not Found</h1>
        <p className="text-sm text-slate-600">
          No student or teacher matched ID &ldquo;{id}&rdquo;.
        </p>
        <Link href="/people" className="inline-block text-sm font-medium text-slate-900 underline">
          Back to People Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6 rounded-lg border border-slate-200 bg-white p-6">
      <div>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-700">
          {person.role}
        </span>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">{person.fullName}</h1>
        <p className="text-sm text-slate-600">{person.email}</p>
      </div>

      {person.role === "student" ? (
        <div className="space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
          <p>
            <span className="font-medium">Grade Level:</span> {person.gradeLevel}
          </p>
          <p>
            <span className="font-medium">Enrolled Course IDs:</span>{" "}
            {person.enrolledCourseIds.join(", ") || "None"}
          </p>
        </div>
      ) : (
        <div className="space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
          <p>
            <span className="font-medium">Department:</span> {person.department}
          </p>
          <p>
            <span className="font-medium">Assigned Course IDs:</span>{" "}
            {person.assignedCourseIds.join(", ") || "None"}
          </p>
        </div>
      )}

      <Link href="/people" className="inline-block text-sm font-medium text-slate-900 underline">
        Back to People Directory
      </Link>
    </div>
  );
}