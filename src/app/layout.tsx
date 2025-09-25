import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CodeSphere",
  description: "CodeSphere - Build, Learn & Deploy Smarter",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-purple-700 text-white">
          <nav className="container mx-auto flex items-center justify-between p-4">
            <h1 className="text-xl font-bold">CodeSphere</h1>
            <ul className="flex gap-6">
              <li><a href="#" className="hover:text-gray-200">Home</a></li>
              <li><a href="#" className="hover:text-gray-200">Docs</a></li>
              <li><a href="#" className="hover:text-gray-200">Tools</a></li>
              <li><a href="#" className="hover:text-gray-200">Community</a></li>
            </ul>
          </nav>
        </header>

        {/* Main Content */}
        <main className="container mx-auto p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white text-center py-4 mt-10">
          <p>© 2025 CodeSphere. Empowering Developers Worldwide.</p>
        </footer>
      </body>
    </html>
  );
}
