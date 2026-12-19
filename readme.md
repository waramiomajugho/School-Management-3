# School Management System (Week 5)

Part 3 of the School Management track ([week-05.md](https://github.com/IsraelIyonsi/fullstack-programme/blob/dev/content/week-05.md#frontend-typescript-and-nextjs)), covering both the layered .NET backend (DI + JSON persistence) and the Next.js App Router + TypeScript frontend in one README.

## Architecture & Dependency Direction

Dependencies point **inward** toward `School.Domain` (zero project references and no persistence/framework dependencies).

```text
School.Console (Presentation / DI Composition Root)
   │
   ├──▶ School.Application (Interfaces, Use Cases, SchoolService)
   │       │
   │       └──▶ School.Domain (Entities & Business Rules)
   │
   └──▶ School.Infrastructure (JSON Repositories, File I/O, IOptions<T>)
           │
           ├──▶ School.Application
           └──▶ School.Domain


Project Layout
School.Domain — Entities and business rules; no ProjectReference entries.

School.Application — IStudentRepository, ITeacherRepository, ICourseRepository, and SchoolService.

School.Infrastructure — JSON-backed repositories using paths from appsettings.json.

School.Console — DI composition root resolving SchoolService (no new for services).

frontend/ — Next.js App Router, TypeScript (strict: true), and Tailwind CSS.

Backend (DI & JSON Persistence)
Stores separate JSON files per entity type in data/ using paths configured in appsettings.json.

Deleting data/ and restarting produces an empty, working school; killing mid-session loses nothing saved.

Swapping file repositories for a fake/in-memory one is a one-line DI change.

Bash
dotnet restore
dotnet build
dotnet run --project School.Console
Frontend (Next.js & TypeScript)
Bash
cd frontend
npm install
npm run dev
Routes: /, /people, /people/[id], /people/new, /courses.

States: loading.tsx (verified with DevTools throttling) and not-found.tsx (e.g., /people/does-not-exist).

Types & Data: Shared types in types/index.ts; server components read local JSON matching the upcoming API shape and pass props to client components.

Checks: npx tsc --noEmit (0 errors, no : any).