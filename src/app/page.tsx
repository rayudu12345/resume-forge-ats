import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-slate-50">
      {/* Hero */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24 text-center">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900 mb-6">
            Build ATS-Friendly Resumes<br className="hidden sm:block" /> That Get Interviews
          </h1>
          <p className="text-lg sm:text-xl text-slate-600 max-w-2xl mx-auto mb-10">
            Professional resume builder with free ATS templates. Premium designs and downloads unlocked with subscription.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/editor"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3.5 rounded-xl font-semibold text-base shadow-sm"
            >
              Start Building Free
            </Link>
            <Link
              href="/templates"
              className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-8 py-3.5 rounded-xl font-semibold text-base"
            >
              Browse Templates
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 sm:py-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">How It Works</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-3xl mb-4">📄</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Choose Template</h3>
              <p className="text-slate-600 text-sm leading-relaxed">2 free ATS-optimized templates. 10 premium designs locked behind subscription.</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-3xl mb-4">✨</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Edit & Preview</h3>
              <p className="text-slate-600 text-sm leading-relaxed">Live editor with structured data. Free users can fully edit free templates.</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-slate-200 shadow-sm">
              <div className="text-3xl mb-4">⬇️</div>
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Download (Paid)</h3>
              <p className="text-slate-600 text-sm leading-relaxed">PDF/DOCX export strictly gated. Free users see upgrade prompt.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Free vs Paid */}
      <section className="bg-white border-t border-slate-200 py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Free vs Premium</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-8 rounded-2xl border border-slate-200">
              <h3 className="text-2xl font-bold text-slate-900 mb-6">Free</h3>
              <ul className="space-y-3 text-sm text-slate-700">
                <li className="flex items-center gap-2">✅ 2 ATS-friendly templates</li>
                <li className="flex items-center gap-2">✅ Full editor & live preview</li>
                <li className="flex items-center gap-2">✅ Save drafts locally</li>
                <li className="flex items-center gap-2 text-slate-400">🔒 Download PDF/DOCX</li>
                <li className="flex items-center gap-2 text-slate-400">🔒 Premium templates</li>
              </ul>
            </div>
            <div className="bg-blue-600 text-white p-8 rounded-2xl shadow-sm">
              <h3 className="text-2xl font-bold mb-6">Premium</h3>
              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">✅ All 12 templates</li>
                <li className="flex items-center gap-2">✅ Unlimited PDF & DOCX downloads</li>
                <li className="flex items-center gap-2">✅ Version history</li>
                <li className="flex items-center gap-2">✅ Priority support</li>
                <li className="flex items-center gap-2">✅ Cancel anytime</li>
              </ul>
              <Link href="/pricing" className="mt-8 inline-block bg-white text-blue-700 px-6 py-3 rounded-lg font-semibold text-sm hover:bg-blue-50">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
