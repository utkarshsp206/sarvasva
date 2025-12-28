export default function Home() {
  return (
    <main className="max-w-5xl mx-auto px-4 py-16">
      <h1 className="text-4xl font-bold text-gray-900">
        SARVASVA
      </h1>

      <p className="mt-4 text-lg text-gray-700">
        The entirety of UPSC preparation — GS notes, Current Affairs, and structured resources.
      </p>

      <div className="mt-8 flex gap-4">
        <a
          href="/subjects"
          className="bg-blue-900 text-white px-6 py-3 rounded-md text-sm font-medium hover:bg-blue-800"
        >
          Explore Subjects
        </a>

        <a
          href="/current-affairs/daily"
          className="border border-gray-300 px-6 py-3 rounded-md text-sm font-medium hover:bg-gray-100"
        >
          Current Affairs
        </a>
      </div>
    </main>
  );
}
