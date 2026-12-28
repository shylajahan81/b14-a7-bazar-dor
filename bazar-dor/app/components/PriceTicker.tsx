export default function PriceTicker() {
  const tickerItems = [
    // প্রথম স্ক্রিনশট থেকে নেওয়া প্রডাক্টসমূহ
    { name: "পেঁয়াজ", price: "৫৪ টাকা", change: "২.০%", isUp: true },
    { name: "আদা", price: "৮৫ টাকা", change: "১.০%", isUp: true },
    { name: "বেগুন", price: "৪৪ টাকা", change: "৪.৮%", isUp: true },
    { name: "রুই মাছ", price: "৪৬ টাকা", change: "৪.০%", isUp: true },
    { name: "ডিম", price: "১৪৮ টাকা", change: "৩.৯%", isUp: true },
    { name: "মাখন (১০০ গ্রাম)", price: "১৪৫ টাকা", change: "৩.৬%", isUp: true },
    { name: "কাঁচামরিচ", price: "৯২ টাকা", change: "২.৪%", isUp: false },
    { name: "রসুন", price: "১২৫ টাকা", change: "১.৪%", isUp: false },
    { name: "আলু", price: "৩০ টাকা", change: "৬.২%", isUp: false },
    { name: "কাতলা মাছ", price: "৪৭ টাকা", change: "৪.৪%", isUp: false },
    { name: "হাঁসের মাংস", price: "২৮৫ টাকা", change: "০.৪%", isUp: false },
    { name: "খাসির মাংস", price: "১,২৫০ টাকা", change: "০.০%", isUp: false },

    // চাল, ডাল ও অন্যান্য ক্যাটাগরি
    { name: "স্বর্ণাদ্ধি চাল", price: "১৪৮ টাকা", change: "২.৯%", isUp: true },
    { name: "মিনিকেট চাল", price: "৯৯ টাকা", change: "২.৯%", isUp: false },
    { name: "নাজির চাল", price: "৭৪ টাকা", change: "০.০%", isUp: null },
    { name: "বাটিম সাইজ চাল", price: "৬৬ টাকা", change: "৩.১%", isUp: true },
    { name: "মসুর ডাল", price: "১৪২ টাকা", change: "২.৯%", isUp: true },
    { name: "মুগ ডাল", price: "১৩৫ টাকা", change: "০.০%", isUp: null },
    { name: "ছোলা", price: "১২০ টাকা", change: "২.৪%", isUp: false },
    { name: "ডাল (খোসাছাড়া)", price: "১৫৬ টাকা", change: "২.৬%", isUp: true },
    { name: "সরিষার তেল", price: "১৯২ টাকা", change: "২.১%", isUp: true },
    { name: "পাম তেল", price: "১৬৮ টাকা", change: "২.০%", isUp: false },
    { name: "ঘানি ভাঙা সরিষার তেল", price: "২১৫ টাকা", change: "২.৪%", isUp: true },

    // মাছ ও মাংসের বাকি আইটেমসমূহ
    { name: "ঢেঁড়স", price: "৩৮ টাকা", change: "০.০%", isUp: null },
    { name: "তেলাপিয়া", price: "৩৬ টাকা", change: "০.০%", isUp: null },
    { name: "ইলিশ মাছ", price: "১,৪৫০ টাকা", change: "০.৪%", isUp: true },
    { name: "চিংড়ি মাছ (খোলা)", price: "৩৩০ টাকা", change: "০.৫%", isUp: true },
    { name: "মুরগির মাংস", price: "২২৫ টাকা", change: "৫.৩%", isUp: false },
    { name: "গরুর মাংস", price: "৯৫০ টাকা", change: "৫.২%", isUp: false },
    { name: "দুধ", price: "১০২ টাকা", change: "২.০%", isUp: true },
    { name: "দই", price: "৯২ টাকা", change: "০.০%", isUp: null },
    { name: "মরিচ গুঁড়া", price: "২৫৫ টাকা", change: "২.০%", isUp: false },
    { name: "ধনেপাতা গুঁড়া", price: "২৬৫ টাকা", change: "০.০%", isUp: null }
  ];

  return (
    <div className="bg-white border-b border-gray-200 py-3 px-4 overflow-hidden shadow-xs">
      <div className="flex items-center gap-4 overflow-x-auto whitespace-nowrap scrollbar-none">
        {tickerItems.map((item, index) => (
          <div key={index} className="flex items-center gap-3 bg-gray-50/80 border border-gray-100 px-3 py-1.5 rounded-lg shrink-0">
            <span className="text-xs font-medium text-gray-700">{item.name}</span>
            <span className="text-xs font-bold text-gray-900">{item.price}</span>
            <span className={`flex items-center text-[11px] font-semibold px-1.5 py-0.5 rounded ${
              item.isUp === true ? 'text-red-600 bg-red-50' : 
              item.isUp === false ? 'text-emerald-600 bg-emerald-50' : 'text-gray-600 bg-gray-100'
            }`}>
              {item.isUp === true ? '▲ ' : item.isUp === false ? '▼ ' : ''} {item.change}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}