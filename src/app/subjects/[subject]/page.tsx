import { subjects } from "@/lib/subjects";
import { topics } from "@/lib/topics";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    subject: string;
  }>;
};

export default async function SubjectPage({ params }: Props) {
  const { subject: slug } = await params;

  const subject = subjects.find(
    (s) => s.slug === slug
  );

  if (!subject) return notFound();

  const subjectTopics = topics[slug] || [];

  return (
    <main className="max-w-6xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-4">
        <Link href="/">Home</Link> /{" "}
        <Link href="/subjects">Subjects</Link> /{" "}
        <span className="text-gray-700">{subject.name}</span>
      </p>

      <h1 className="text-3xl font-bold">
        {subject.name}
      </h1>

      <p className="mt-3 text-gray-700">
        {subject.description}
      </p>

      {/* Topics */}
      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
        {subjectTopics.map((topic) => (
          <Link
            key={topic.slug}
            href={`/subjects/${slug}/${topic.slug}`}
            className="border rounded-lg p-6 hover:shadow-md transition"
          >
            <h2 className="text-xl font-semibold">
              {topic.title}
            </h2>
            <p className="mt-2 text-gray-700 text-sm">
              {topic.description}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
