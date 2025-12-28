import { subjects } from "@/lib/subjects";
import { topics } from "@/lib/topics";
import { notFound } from "next/navigation";
import Link from "next/link";

type Props = {
  params: Promise<{
    subject: string;
    topic: string;
  }>;
};

export default async function TopicPage({ params }: Props) {
  const { subject: subjectSlug, topic: topicSlug } = await params;

  const subject = subjects.find(
    (s) => s.slug === subjectSlug
  );

  if (!subject) return notFound();

  const topic = topics[subjectSlug]?.find(
    (t) => t.slug === topicSlug
  );

  if (!topic) return notFound();

  return (
    <main className="max-w-4xl mx-auto px-4 py-12">
      {/* Breadcrumb */}
      <p className="text-sm text-gray-500 mb-4">
        <Link href="/">Home</Link> /{" "}
        <Link href="/subjects">Subjects</Link> /{" "}
        <Link href={`/subjects/${subject.slug}`}>
          {subject.name}
        </Link>{" "}
        / <span className="text-gray-700">{topic.title}</span>
      </p>

      <h1 className="text-3xl font-bold">
        {topic.title}
      </h1>

      <p className="mt-4 text-gray-700">
        {topic.description}
      </p>

      <div className="mt-8 border rounded-lg p-6 bg-gray-50">
        <p className="text-sm text-gray-600">
          Detailed notes, explanations, and downloadable PDFs will appear here.
        </p>
      </div>
    </main>
  );
}
