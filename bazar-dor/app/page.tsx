
import Navbar from "./components/Navbar";
import PriceTicker from "./components/PriceTicker";
import Hero from "./components/Hero";
import Footer from "./components/Footer";
import ProductCard from "./components/ProductCard";
import { Suspense } from "react";

function getProductIcon(name: string = "") {
  if (name.includes("পেঁয়াজ")) return "🧅";
  if (name.includes("বেগুন")) return "🍆";
  if (name.includes("রসুন")) return "🧄";
  if (name.includes("আদা")) return "🫚";
  if (name.includes("মরিচ")) return "🌶️";
  if (name.includes("আলু")) return "🥔";
  if (name.includes("চাল")) return "🍚";
  if (name.includes("ডাল")) return "🫘";
  if (name.includes("তেল")) return "🍾";
  if (name.includes("মাছ")) return "🐟";
  if (name.includes("মাংস")) return "🍖";
  if (name.includes("ডিম")) return "🥚";
  if (name.includes("দুধ") || name.includes("দই")) return "🥛";
  if (name.includes("মাখন")) return "🧈";
  return "📦";
}

async function getBazarData() {
  const fallbackList = [
    { id: 1, name: "স্বর্ণমাছি চাল", price: "১৪৮", unit: "প্রতি কেজি", change: "▲ ২.৮%" },
    { id: 2, name: "মিনিকেট চাল", price: "৯৯", unit: "প্রতি কেজি", change: "▼ ২.৯%" },
    { id: 3, name: "নাজির চাল", price: "৭৪", unit: "প্রতি কেজি", change: "― ০.০%" },
    { id: 4, name: "বাটাম সাইজ চাল", price: "৬৬", unit: "প্রতি কেজি", change: "▲ ৩.৬%" },
    { id: 5, name: "মসুর ডাল", price: "১৪২", unit: "প্রতি কেজি", change: "▲ ১.৫%" },
    { id: 6, name: "মুগ ডাল", price: "১৭৫", unit: "প্রতি কেজি", change: "― ০.০%" },
    { id: 7, name: "ছোলা", price: "১২০", unit: "প্রতি কেজি", change: "▼ ২.৪%" },
    { id: 8, name: "আমন চাল (খোসাসিলা)", price: "১৪৬", unit: "প্রতি কেজি", change: "▲ ২.৬%" },
    { id: 9, name: "সরিষার তেল", price: "১৯২", unit: "প্রতি লিটার", change: "▲ ২.১%" },
    { id: 10, name: "পাম তেল", price: "১৬৮", unit: "প্রতি লিটার", change: "▼ ১.০%" },
    { id: 11, name: "খাঁটি ভাঙা সরিষার তেল", price: "২১৫", unit: "প্রতি লিটার", change: "▲ ২.৫%" },
    { id: 12, name: "আলু", price: "৩০", unit: "প্রতি কেজি", change: "▼ ৬.২%" },
    { id: 13, name: "পেঁয়াজ", price: "৫৪", unit: "প্রতি কেজি", change: "▲ ১২.০%" },
    { id: 14, name: "কাঁচামরিচ", price: "৯২", unit: "প্রতি কেজি", change: "▼ ১২.০%" },
    { id: 15, name: "বেগুন", price: "৮৮", unit: "প্রতি কেজি", change: "▲ ৪.৬%" },
    { id: 16, name: "ঢেঁড়স", price: "৩৮", unit: "প্রতি কেজি", change: "― ০.০%" },
    { id: 17, name: "রুই মাছ", price: "৪৬", unit: "প্রতি কেজি", change: "▲ ৪.০%" },
    { id: 18, name: "তেলাপিয়া", price: "৭৬", unit: "প্রতি কেজি", change: "― ০.০%" },
    { id: 19, name: "ইলিশ মাছ", price: "১,৮৫০", unit: "প্রতি কেজি", change: "▲ ০.৪%" },
    { id: 20, name: "কাটলা মাছ", price: "৪৩", unit: "প্রতি কেজি", change: "▼ ৪.৪%" },
    { id: 21, name: "চিড়ি মাছ (খোলা)", price: "৭৩০", unit: "প্রতি কেজি", change: "▲ ০.১%" },
    { id: 22, name: "মুরগির মাংস", price: "২২৭", unit: "প্রতি কেজি", change: "▼ ১.০%" },
    { id: 23, name: "গরুর মাংস", price: "৯১০", unit: "প্রতি কেজি", change: "▼ ১.২%" },
    { id: 24, name: "খাসির মাংস", price: "১,২৫০", unit: "প্রতি কেজি", change: "▼ ০.০%" },
    { id: 25, name: "হাঁসের মাংস", price: "২৮৫", unit: "প্রতি কেজি", change: "▼ ০.৪%" },
    { id: 26, name: "ডিম", price: "১৪৮", unit: "প্রতি ডজন", change: "▲ ৩.৯%" },
    { id: 27, name: "দুধ", price: "১০২", unit: "প্রতি লিটার", change: "▲ ২.০%" },
    { id: 28, name: "দই", price: "৯২", unit: "প্রতি লিটার", change: "― ০.০%" },
    { id: 29, name: "মাখন (১০০ গ্রাম)", price: "১৫৫", unit: "প্রতি পিস", change: "▲ ৩.৬%" },
    { id: 30, name: "আদা", price: "৮৫", unit: "প্রতি কেজি", change: "▲ ১.০%" },
    { id: 31, name: "রসুন", price: "১২৫", unit: "প্রতি কেজি", change: "▼ ৭.৫%" },
    { id: 32, name: "মরিচ গুঁড়া", price: "২৪৫", unit: "প্রতি কেজি", change: "▼ ১.০%" },
    { id: 33, name: "ধনেপাতা গুঁড়া", price: "২৬৫", unit: "প্রতি কেজি", change: "― ০.০%" }
  ];

  try {
    const res = await fetch("https://api.abcz.workers.dev/api/bazardor",{
      next: { revalidate: 60 },
    });
    if (!res.ok) return fallbackList;
    const json = await res.json();
    const data = Array.isArray(json) ? json : json?.products || json?.data || [];
    return data.length > 0 ? data : fallbackList;
  } catch (error) {
    return fallbackList;
  }
}
export default async function HomePage() {
  const products = await getBazarData();

  const topRisers = products.filter(
    (item: any) =>
      item.status === "up" ||
      (item.change && (item.change.includes("▲") || item.change.includes("up")))
  );

  const topFallers = products.filter(
    (item: any) =>
      item.status === "down" ||
      (item.change && (item.change.includes("▼") || item.change.includes("down")))
  );

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col justify-between">
      <div>
        <Navbar />
        <PriceTicker />
        <Hero />

        <main className="max-w-7xl mx-auto px-4 py-8 space-y-10">
          {topRisers.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-red-600 font-bold">▲</span>
                <h2 className="text-xl font-bold text-gray-800">আজ দাম বেড়েছে</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {topRisers.map((product: any, idx: number) => {
                  const productName = product.name || product.nameBn || "";
                  return (
                    <div
                      key={product.id || idx}
                      className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-xl flex-shrink-0 border border-gray-100">
                          {product.image && product.image.startsWith("http") ? (
                            <img
                              src={product.image}
                              alt={productName}
                              className="w-full h-full object-cover rounded-full"
                            />
                          ) : (
                            <span>{getProductIcon(productName)}</span>
                          )}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800">
                            {productName}
                          </h3>
                          <p className="text-[11px] text-gray-400 mt-0.5">
                            {product.unit}
                          </p>
                          <p className="text-[11px] text-gray-400 font-medium mt-1">আজকের দাম</p>
                          <span className="text-base font-extrabold text-gray-900">
                            {product.price} টাকা
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-red-500 bg-red-50 px-2 py-1 rounded-md">
                        {product.change || "▲ 0.0%"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {topFallers.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <span className="text-emerald-600 font-bold">▼</span>
                <h2 className="text-xl font-bold text-gray-800">আজ দাম কমেছে</h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {topFallers.map((product: any, idx: number) => {
                  const productName = product.name || product.nameBn || "";
                  return (
                    <div
                      key={product.id || idx}
                      className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-xl flex-shrink-0 border border-gray-100">
                          {product.image && product.image.startsWith("http") ? (
                            <img
                              src={product.image}
                              alt={productName}
                              className="w-full h-full object-cover rounded-full"
                            />
                          ) : (
                            <span>{getProductIcon(productName)}</span>
                          )}
                        </div>
                        <div>
                          <h3 className="text-sm font-bold text-gray-800">
                            {productName}
                          </h3>
                          <p className="text-[11px] text-gray-400 mt-0.5">
                            {product.unit}
                          </p>
                          <p className="text-[11px] text-gray-400 font-medium mt-1">আজকের দাম</p>
                          <span className="text-base font-extrabold text-gray-900">
                            {product.price} টাকা
                          </span>
                        </div>
                      </div>
                      <span className="text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                        {product.change || "▼ 0.0%"}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          <section>
            <div className="mb-4">
              <h2 className="text-xl font-bold text-gray-800">সব পণ্য</h2>
              <p className="text-xs text-gray-500 mt-1">
                মোট {products.length}টি পণ্য দেখানো হচ্ছে
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {products.map((product: any, idx: number) => {
                const productName = product.name || product.nameBn || "";
                return (
                  <div
                    key={product.id || idx}
                    className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-xl flex-shrink-0 border border-gray-100">
                        {product.image && product.image.startsWith("http") ? (
                          <img
                            src={product.image}
                            alt={productName}
                            className="w-full h-full object-cover rounded-full"
                          />
                        ) : (
                          <span>{getProductIcon(productName)}</span>
                        )}
                      </div>
                      <div>
                        <h3 className="text-sm font-bold text-gray-800">
                          {productName}
                        </h3>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          {product.unit}
                        </p>
                        <p className="text-[11px] text-gray-400 font-medium mt-1">আজকের দাম</p>
                        <span className="text-base font-extrabold text-gray-900">
                          {product.price} টাকা
                        </span>
                      </div>
                    </div>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-md ${
                        product.status === "up" || product.change?.includes("▲")
                          ? "text-red-500 bg-red-50"
                          : product.status === "down" || product.change?.includes("▼")
                          ? "text-emerald-600 bg-emerald-50"
                          : "text-gray-500 bg-gray-50"
                      }`}
                    >
                      {product.change || "― 0.0%"}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>
        </main>
      </div>

      <Footer />
    </div>
  );
}