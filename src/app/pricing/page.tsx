import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 sm:py-20">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">Simple Pricing</h1>
          <p className="text-slate-600">Start free. Upgrade when you need downloads and premium templates.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Free</h2>
            <p className="text-4xl font-bold text-slate-900 my-4">$0</p>
            <ul className="space-y-3 mb-8 text-sm text-slate-700">
              <li className="flex gap-2">✅ 2 ATS templates</li>
              <li className="flex gap-2">✅ Full editor</li>
              <li className="flex gap-2">✅ Live preview</li>
              <li className="flex gap-2 text-slate-400">🔒 PDF/DOCX download</li>
            </ul>
            <Link href="/editor" className="block text-center border border-slate-300 py-3 rounded-lg font-medium text-slate-700 hover:bg-slate-50">
              Current Plan
            </Link>
          </div>

          <div className="bg-blue-600 text-white rounded-2xl p-8 shadow-sm relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
              MOST POPULAR
            </div>
            <h2 className="text-2xl font-bold">Premium</h2>
            <p className="text-4xl font-bold my-4">$12<span className="text-lg font-normal">/mo</span></p>
            <p className="text-blue-100 text-sm mb-6">or $96/year (save 33%)</p>
            <ul className="space-y-3 mb-8 text-sm">
              <li className="flex gap-2">✅ All 12 templates</li>
              <li className="flex gap-2">✅ Unlimited PDF & DOCX</li>
              <li className="flex gap-2">✅ Version history</li>
              <li className="flex gap-2">✅ Priority support</li>
            </ul>
            <button className="w-full bg-white text-blue-700 py-3 rounded-lg font-semibold hover:bg-blue-50">
              Upgrade to Premium
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
