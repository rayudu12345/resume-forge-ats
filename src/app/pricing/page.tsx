import Link from "next/link";

export default function PricingPage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-16">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Simple Pricing</h1>
        <p className="text-gray-600">Start free. Upgrade when you need downloads and premium templates.</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 max-w-3xl mx-auto">
        <div className="bg-white border rounded-2xl p-8">
          <h2 className="text-2xl font-bold">Free</h2>
          <p className="text-4xl font-bold my-4">$0</p>
          <ul className="space-y-3 mb-8 text-sm">
            <li className="flex gap-2">✅ 2 ATS templates</li>
            <li className="flex gap-2">✅ Full editor</li>
            <li className="flex gap-2">✅ Live preview</li>
            <li className="flex gap-2 text-gray-400">🔒 PDF/DOCX download</li>
          </ul>
          <Link href="/editor" className="block text-center border py-3 rounded-lg font-medium hover:bg-gray-50">
            Current Plan
          </Link>
        </div>

        <div className="bg-blue-600 text-white border-2 border-blue-600 rounded-2xl p-8 relative">
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-amber-400 text-black text-xs font-bold px-3 py-1 rounded-full">
            MOST POPULAR
          </div>
          <h2 className="text-2xl font-bold">Premium</h2>
          <p className="text-4xl font-bold my-4">$12<span className="text-lg font-normal">/mo</span></p>
          <p className="text-blue-100 text-sm mb-4">or $96/year (save 33%)</p>
          <ul className="space-y-3 mb-8 text-sm">
            <li className="flex gap-2">✅ All 12 templates</li>
            <li className="flex gap-2">✅ Unlimited PDF & DOCX</li>
            <li className="flex gap-2">✅ Version history</li>
            <li className="flex gap-2">✅ Priority support</li>
          </ul>
          <button className="w-full bg-white text-blue-700 py-3 rounded-lg font-semibold hover:bg-gray-100">
            Upgrade to Premium
          </button>
          <p className="text-xs text-blue-200 text-center mt-3">Stripe Checkout in production</p>
        </div>
      </div>
    </div>
  );
}
