import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <section className="bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-7xl mx-auto px-4 py-24 text-center">
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight mb-6">
            Build ATS-Friendly Resumes<br />That Get Interviews
          </h1>
          <p className="text-xl text-blue-100 max-w-2xl mx-auto mb-10">
            Professional resume builder with free ATS templates. Premium designs and downloads unlocked with subscription.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/editor"
              className="bg-white text-blue-700 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition"
            >
              Start Building Free
            </Link>
            <Link
              href="/templates"
              className="border border-white/30 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white/10 transition"
            >
              Browse Templates
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border">
              <div className="text-3xl mb-4">📄</div>
              <h3 className="text-xl font-semibold mb-2">Choose Template</h3>
              <p className="text-gray-600">2 free ATS-optimized templates. 10 premium designs locked behind subscription.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border">
              <div className="text-3xl mb-4">✨</div>
              <h3 className="text-xl font-semibold mb-2">Edit & Preview</h3>
              <p className="text-gray-600">Live editor with structured data. Free users can fully edit free templates.</p>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm border">
              <div className="text-3xl mb-4">⬇️</div>
              <h3 className="text-xl font-semibold mb-2">Download (Paid)</h3>
              <p className="text-gray-600">PDF/DOCX export strictly gated. Free users see upgrade prompt.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-20">
        <div className="max-w-5xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-center mb-12">Free vs Premium</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border-2 border-gray-200">
              <h3 className="text-2xl font-bold mb-4">Free</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">✅ 2 ATS-friendly templates</li>
                <li className="flex items-center gap-2">✅ Full editor & live preview</li>
                <li className="flex items-center gap-2">✅ Save drafts locally</li>
                <li className="flex items-center gap-2 text-gray-400">🔒 Download PDF/DOCX</li>
                <li className="flex items-center gap-2 text-gray-400">🔒 Premium templates</li>
              </ul>
            </div>
            <div className="bg-blue-600 text-white p-8 rounded-2xl">
              <h3 className="text-2xl font-bold mb-4">Premium</h3>
              <ul className="space-y-3">
                <li className="flex items-center gap-2">✅ All 12 templates</li>
                <li className="flex items-center gap-2">✅ Unlimited PDF & DOCX downloads</li>
                <li className="flex items-center gap-2">✅ Version history</li>
                <li className="flex items-center gap-2">✅ Priority support</li>
                <li className="flex items-center gap-2">✅ Cancel anytime</li>
              </ul>
              <Link href="/pricing" className="mt-6 inline-block bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
