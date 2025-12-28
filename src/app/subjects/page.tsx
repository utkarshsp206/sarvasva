import Link from "next/link";
import { subjects } from "@/lib/subjects";

export default function SubjectsPage() {
  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Subjects</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {subjects.map((subject) => (
          <Link
            key={subject.slug}
            href={`/subjects/${subject.slug}`}
            className="border rounded-lg p-6 hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold">
              {subject.name}
            </h2>
            <p className="mt-2 text-gray-700 text-sm">
              {subject.description}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
