import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "SARVASVA | Integrated UPSC GS Platform",
  description: "Structured GS notes, current affairs, and resources for UPSC aspirants.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-white text-gray-900">
        {/* Navbar */}
        <header className="border-b">
          <nav className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
            <Link href="/" className="text-xl font-bold tracking-wide">
              SARVASVA
            </Link>

            <div className="flex gap-6 text-sm font-medium">
              <Link href="/subjects" className="hover:text-blue-900">
                Subjects
              </Link>
              <Link href="/current-affairs/daily" className="hover:text-blue-900">
                Current Affairs
              </Link>
              <Link href="/login" className="hover:text-blue-900">
                Login
              </Link>
            </div>
          </nav>
        </header>

        {/* Page Content */}
        {children}

        {/* Footer */}
        <footer className="border-t mt-20">
          <div className="max-w-6xl mx-auto px-4 py-6 text-sm text-gray-600">
            © {new Date().getFullYear()} SARVASVA · The entirety of preparation.
          </div>
        </footer>
      </body>
    </html>
  );
}
