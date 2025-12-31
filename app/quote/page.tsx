import Link from "next/link";

export default function QuoteIndexPage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="w-full max-w-xl text-center space-y-6">
        <h1 className="text-4xl font-bold">Get a Roof Quote</h1>
        <p className="text-gray-600">
          Choose a quote flow to continue.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            href="/quote/demo-roofer"
            className="inline-flex items-center justify-center rounded-lg bg-black px-5 py-3 text-white hover:opacity-90"
          >
            Demo Roofer Quote Form
          </Link>

          <Link
            href="/"
            className="inline-flex items-center justify-center rounded-lg border px-5 py-3 hover:bg-gray-50"
          >
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  );
}
