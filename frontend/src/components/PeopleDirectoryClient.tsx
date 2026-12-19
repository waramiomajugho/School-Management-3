"use client";

import { useState } from "react";
import Link from "next/link";
import type { Person } from "@/types";

interface PeopleDirectoryClientProps {
  people: Person[];
}

export default function PeopleDirectoryClient({
  people,
}: PeopleDirectoryClientProps) {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState<"all" | "student" | "teacher">(
    "all"
  );

  const filteredPeople = people.filter((person) => {
    const matchesRole = roleFilter === "all" || person.role === roleFilter;
    const query = search.trim().toLowerCase();
    const matchesSearch =
      query === "" ||
      person.fullName.toLowerCase().includes(query) ||
      person.email.toLowerCase().includes(query);

    return matchesRole && matchesSearch;
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-col gap-3 rounded-lg border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by name or email..."
          className="w-full rounded-md border border-slate-300 px-3 py-2 text-sm sm:max-w-xs"
        />

        <div className="flex gap-2">
          {(["all", "student", "teacher"] as const).map((role) => (
            <button
              key={role}
              type="button"
              onClick={() => setRoleFilter(role)}
              className={`rounded-md px-3 py-1.5 text-xs font-medium capitalize ${
                roleFilter === role
                  ? "bg-slate-900 text-white"
                  : "border border-slate-300 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>

      <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
        {filteredPeople.length === 0 ? (
          <li className="p-6 text-sm text-slate-500">
            No matching people found.
          </li>
        ) : (
          filteredPeople.map((person) => (
            <li
              key={person.id}
              className="flex items-center justify-between p-4"
            >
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
          ))
        )}
      </ul>
    </div>
  );
}