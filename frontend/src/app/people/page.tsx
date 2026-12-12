import Link from "next/link";
import students from "@/data/students.json";
import teachers from "@/data/teachers.json";
import PeopleDirectoryClient from "@/components/PeopleDirectoryClient";
import type { Student, Teacher, Person } from "@/Types";

export default function PeoplePage() {
  const typedStudents = students as Student[];
  const typedTeachers = teachers as Teacher[];
  const people: Person[] = [...typedStudents, ...typedTeachers];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            People Directory
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Search or filter students and teachers, then open a profile.
          </p>
        </div>
        <Link
          href="/people/new"
          className="rounded-md bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-800"
        >
          Add Person
        </Link>
      </div>

      <PeopleDirectoryClient people={people} />
    </div>
  );
}