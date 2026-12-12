import Link from "next/link";
import students from "@/data/students.json";
import teachers from "@/data/teachers.json";
import type { Student, Teacher, Person } from "@/Types";

export default function PeoplePage() {
  const typedStudents = students as Student[];
  const typedTeachers = teachers as Teacher[];
  const people: Person[] = [...typedStudents, ...typedTeachers];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">People Directory</h1>
          <p className="mt-1 text-sm text-slate-600">
            Click a student or teacher to view their details.
          </p>
        </div>
        <Link
          href="/people/new"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Add Person
        </Link>
      </div>

      <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
        {people.map((person) => (
          <li key={person.id} className="flex items-center justify-between p-4">
            <div>
              <Link
                href={`/people/${person.id}`}
                className="font-medium text-slate-900 hover:underline"
              >
                {person.fullName}
              </Link>
              <p className="text-sm text-slate-500">{person.email}</p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-700">
              {person.role}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}