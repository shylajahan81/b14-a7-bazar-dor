import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ProductDetailsPage() {
  // বাজারভিত্তিক ডামি ডেটা টেবিলের জন্য
  const marketPrices = [
    { market: "মাঠ বাজার", location: "ময়মনসিংহ", min: "৫৯ টাকা", max: "৬২ টাকা", avg: "৬০ টাকা" },
    { market: "সদর বাজার", location: "রাজশাহী", min: "৬০ টাকা", max: "৬৬ টাকা", avg: "৬৩ টাকা" },
    { market: "বাজারহাট", location: "খুলনা", min: "৬০ টাকা", max: "৬৭ টাকা", avg: "৬৩.৫০ টাকা" },
    { market: "বাসারহাট বাজার", location: "রাজশাহী", min: "৬০ টাকা", max: "৬৮ টাকা", avg: "৬৫ টাকা" },
    { market: " চৌর বাজার", location: "ময়মনসিংহ", min: "৬০ টাকা", max: "৬৯ টাকা", avg: "৬৪.৫০ টাকা" },
    { market: "আমতলী বাজার ", location: "চট্টগ্রাম", min: "৬১ টাকা", max: "৬৯ টাকা", avg: "৬৫ টাকা" },
    { market: "চন্দন বাজার", location: "খুলনা", min: "৬২ টাকা", max: "৬৯ টাকা", avg: "৬৪.৫০ টাকা" },
    { market: "চৌরাস্তা বাজার", location: "সিলেট", min: "৬৩ টাকা", max: "৭০ টাকা", avg: "৬৭ টাকা" },
    { market: "গ্রীন মার্কেট, মিরপুর", location: "ঢাকা", min: "৬৪ টাকা", max: "৭৪ টাকা", avg: "৬৯.৫০ টাকা" },
    { market: "চৌদগ্রাম বাজার", location: "চট্টগ্রাম", min: "৬৩ টাকা", max: "৭১ টাকা", avg: "৬৭ টাকা" },
    { market: "আসাম বাজার", location: "সিলেট", min: "৬৫ টাকা", max: "৭৩ টাকা", avg: "৬৯.১০ টাকা" },
    { market: "কারওয়ান বাজার", location: "ঢাকা", min: "৬২ টাকা", max: "৭২ টাকা", avg: "৬৬ টাকা" },
  ];

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-5xl mx-auto px-4 py-6">
          
          {/*  ব্রেডক্রাম্ব */}
          <div className="text-xs text-gray-400 mb-4 flex items-center gap-2">
            <span>ডোর</span>
            <span>›</span>
            <span>চাল</span>
            <span>›</span>
            <span className="text-gray-700 font-medium">বাটাম সাইজ চাল</span>
          </div>

          {/*  হেডার কার্ড */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-xl">
                🍚
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-800">বাটাম সাইজ চাল</h1>
                <p className="text-xs text-gray-400 mt-0.5">প্রতি কেজি · চাল</p>
                <p className="text-[11px] text-gray-500 mt-1">কালের তুলনায় আজ দাম কমেছে - ১ টাকা</p>
              </div>
            </div>

            <div className="text-right">
              <p className="text-[11px] text-gray-400 font-medium">আজকের দাম</p>
              <p className="text-2xl font-extrabold text-gray-900 mt-0.5">৬৬</p>
              <p className="text-[11px] text-gray-500">টাকা / কেজি</p>
              <span className="inline-flex items-center text-[11px] font-semibold text-red-500 mt-1 bg-red-50 px-2 py-0.5 rounded">
                ▲ ৩.৬%
              </span>
            </div>
          </div>

          {/*  কার্ড */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6">
            <h2 className="text-sm font-bold text-gray-800 mb-4">দামের সারসংক্ষেপ</h2>
            
            <div className="grid grid-cols-3 gap-4 border-t border-gray-100 pt-4 text-center">
              <div>
                <p className="text-xs text-gray-400 mb-1">সর্বনিম্ন দাম</p>
                <p className="text-base font-bold text-emerald-600">৫৯ টাকা</p>
                <p className="text-[10px] text-gray-400 mt-0.5">সাভার বাজার বাজার</p>
              </div>

              <div className="border-x border-gray-100">
                <p className="text-xs text-gray-400 mb-1">সর্বাধিক দাম</p>
                <p className="text-base font-bold text-red-500">৭৪ টাকা</p>
                <p className="text-[10px] text-gray-400 mt-0.5">গ্রীন মার্কেট বাজার</p>
              </div>

              <div>
                <p className="text-xs text-gray-400 mb-1">গড় দাম</p>
                <p className="text-base font-bold text-gray-800">৬৬ টাকা</p>
                <p className="text-[10px] text-gray-400 mt-0.5">প্রতি কেজির গড় হিসাব</p>
              </div>
            </div>
          </div>

          {/* ৪. বাজারভিত্তিক আজকের দাম  */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6">
            <div className="p-5 border-b border-gray-100">
              <h2 className="text-sm font-bold text-gray-800">বাজারভিত্তিক আজকের দাম</h2>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-gray-100 text-[11px] text-gray-400 bg-gray-50/50">
                    <th className="py-3 px-4 font-semibold">বাজার</th>
                    <th className="py-3 px-4 font-semibold">বিভাগ</th>
                    <th className="py-3 px-4 font-semibold">সর্বনিম্ন</th>
                    <th className="py-3 px-4 font-semibold">সর্বাধিক</th>
                    <th className="py-3 px-4 font-semibold">গড়</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 text-xs text-gray-700">
                  {marketPrices.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50/55 transition">
                      <td className="py-3 px-4 font-medium text-gray-900">{item.market}</td>
                      <td className="py-3 px-4 text-gray-500">{item.location}</td>
                      <td className="py-3 px-4">{item.min}</td>
                      <td className="py-3 px-4">{item.max}</td>
                      <td className="py-3 px-4 font-semibold">{item.avg}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </main>
      </div>

      <Footer />
    </div>
  );
}