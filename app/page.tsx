export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-xl text-center p-8">
        <h1 className="text-4xl font-bold mb-4">RoofReadyHub</h1>
        <p className="text-gray-600 mb-6">
          Get a fast, accurate roof quote using satellite measurements.
        </p>
        <a
          href="/quote/demo-roofer"
          className="inline-block bg-black text-white px-6 py-3 rounded-md"
        >
          Get a Free Roof Quote
        </a>
      </div>
    </main>
  );
}
