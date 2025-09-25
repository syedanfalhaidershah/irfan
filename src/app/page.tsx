export default function HomePage() {
  return (
    <section className="text-center space-y-10">
      {/* Hero Section */}
      <div className="space-y-4">
        <h2 className="text-4xl font-bold text-purple-700">
          Welcome to CodeSphere
        </h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          The ultimate platform for developers. Explore tutorials, tools, and
          community projects to take your coding skills to the next level.
        </p>
        <button className="bg-purple-700 text-white px-6 py-2 rounded-lg shadow hover:bg-purple-800">
          Get Started
        </button>
      </div>

      {/* Featured Tools */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-white shadow rounded-lg p-6">
          <img
            src="https://via.placeholder.com/300x200"
            alt="Code Editor"
            className="rounded-lg"
          />
          <h3 className="mt-4 text-lg font-semibold">Online Code Editor</h3>
          <p className="text-gray-600">
            Write and test code instantly in your browser.
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <img
            src="https://via.placeholder.com/300x200"
            alt="API Playground"
            className="rounded-lg"
          />
          <h3 className="mt-4 text-lg font-semibold">API Playground</h3>
          <p className="text-gray-600">
            Experiment with APIs and integrations easily.
          </p>
        </div>

        <div className="bg-white shadow rounded-lg p-6">
          <img
            src="https://via.placeholder.com/300x200"
            alt="Docs Library"
            className="rounded-lg"
          />
          <h3 className="mt-4 text-lg font-semibold">Docs Library</h3>
          <p className="text-gray-600">
            Access guides and documentation in one place.
          </p>
        </div>
      </div>
    </section>
  );
}
