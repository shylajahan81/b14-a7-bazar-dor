import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { Suspense, use } from "react";

// সব ক্যাটাগরির ডেটাবেস
const categoryDataMap: Record<string, { title: string; icon: string; products: any[] }> = {
  rice: {
    title: "চাল",
    icon: "🍚",
    products: [
      { id: 1, name: "স্বর্ণমাছি চাল", unit: "প্রতি কেজি", price: "১৪৮", change: "up", percentage: "২.৭%" },
      { id: 2, name: "মিনিকেট চাল", unit: "প্রতি কেজি", price: "৯৯", change: "down", percentage: "২.৯%" },
      { id: 3, name: "নাজির চাল", unit: "প্রতি কেজি", price: "৭৪", change: "neutral", percentage: "০.০%" },
      { id: 4, name: "বাটাম সাইজ চাল", unit: "প্রতি কেজি", price: "৬৬", change: "up", percentage: "৩.৬%" },
    ],
  },
  lentils: {
    title: "ডাল",
    icon: "🫘",
    products: [
      { id: 1, name: "মসুর ডাল (সরু)", unit: "প্রতি কেজি", price: "১৪০", change: "up", percentage: "১.৫%" },
      { id: 2, name: "মুগ ডাল", unit: "প্রতি কেজি", price: "১৬৫", change: "down", percentage: "০.৮%" },
      { id: 3, name: "বুট ডাল", unit: "প্রতি কেজি", price: "১১০", change: "neutral", percentage: "০.০%" },
    ],
  },
  oil: {
    title: "তেল",
    icon: "🛢️",
    products: [
      { id: 1, name: "সয়াবিন তেল (১ লিটার)", unit: "প্রতি বোতল", price: "১৭৫", change: "up", percentage: "২.০%" },
      { id: 2, name: "সর্ষের তেল (১ লিটার)", unit: "প্রতি বোতল", price: "২২০", change: "neutral", percentage: "০.০%" },
    ],
  },
  spices: {
    title: "মসলা",
    icon: "🧄",
    products: [
      { id: 1, name: "দেশি পেঁয়াজ", unit: "প্রতি কেজি", price: "১১০", change: "down", percentage: "৪.২%" },
      { id: 2, name: "আমদানি করা রসুন", unit: "প্রতি কেজি", price: "১৮০", change: "up", percentage: "১.১%" },
    ],
  },
  vegetables: {
    title: "সবজি",
    icon: "🥦",
    products: [
      { id: 1, name: "আলু", unit: "প্রতি কেজি", price: "৫৫", change: "up", percentage: "৩.০%" },
      { id: 2, name: "টমেটো", unit: "প্রতি কেজি", price: "১২০", change: "down", percentage: "৫.৫%" },
    ],
  },
  fish: {
    title: "মাছ-মাংস",
    icon: "🐟",
    products: [
      { id: 1, name: "রুই মাছ", unit: "প্রতি কেজি", price: "৩৮০", change: "up", percentage: "১.২%" },
      { id: 2, name: "ব্রয়লার মুরগি", unit: "প্রতি কেজি", price: "১৯০", change: "down", percentage: "২.১%" },
    ],
  },
  meat: {
    title: "মাছ-মাংস",
    icon: "🐟",
    products: [
      { id: 1, name: "রুই মাছ", unit: "প্রতি কেজি", price: "৩৮০", change: "up", percentage: "১.২%" },
      { id: 2, name: "ব্রয়লার মুরগি", unit: "প্রতি কেজি", price: "১৯০", change: "down", percentage: "২.১%" },
    ],
  },
};


function CategoryContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);

  const currentCategory = categoryDataMap[slug] || {
    title: decodeURIComponent(slug),
    icon: "📦",
    products: [
      { id: 1, name: "সাধারণ পণ্য ১", unit: "প্রতি একক", price: "১০০", change: "up", percentage: "১.০%" },
      { id: 2, name: "সাধারণ পণ্য ২", unit: "প্রতি একক", price: "১৫০", change: "down", percentage: "০.৫%" },
    ],
  };

  return (
    <div className="min-h-screen bg-[#F8F9FA] flex flex-col justify-between">
      <div>
        <Navbar />

        <main className="max-w-6xl mx-auto px-4 py-6">
          
          {/* হেডার সেকশন */}
          <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm mb-6 flex items-center gap-4">
            <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center text-2xl">
              {currentCategory.icon}
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-800">{currentCategory.title}</h1>
              <p className="text-xs text-gray-500 mt-0.5">
                {currentCategory.products.length}টি পণ্যের আজকের দাম ও পরিবর্তন
              </p>
            </div>
          </div>

          {/* ফিল্টার সেকশন */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-xs text-gray-500">
              মোট {currentCategory.products.length}টি পণ্য দেখানো হচ্ছে
            </p>
            
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500">সাজান</span>
              <select className="text-xs bg-white border border-gray-200 rounded-lg px-3 py-1.5 focus:outline-none text-gray-700 shadow-sm">
                <option value="default">ফিল্টার</option>
                <option value="low-to-high">কম থেকে বেশি দাম</option>
                <option value="high-to-low">বেশি থেকে কম দাম</option>
              </select>
            </div>
          </div>

          {/* প্রোডাক্ট কার্ড গ্রিড */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
            {currentCategory.products.map((product) => (
              <div 
                key={product.id} 
                className="bg-white p-5 rounded-2xl border border-gray-100 shadow-sm flex flex-col justify-between hover:shadow-md transition"
              >
                <div>
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-gray-50 rounded-full flex items-center justify-center text-lg flex-shrink-0">
                      {currentCategory.icon}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-gray-800">{product.name}</h3>
                      <p className="text-[11px] text-gray-400 mt-0.5">{product.unit}</p>
                    </div>
                  </div>

                  <p className="text-[11px] text-gray-400 font-medium">আজকের দাম</p>
                  <div className="flex items-baseline justify-between mt-0.5">
                    <span className="text-lg font-extrabold text-gray-900">{product.price} টাকা</span>
                    
                    <div>
                      {product.change === "up" && (
                        <span className="text-[11px] font-semibold text-red-500 flex items-center gap-0.5">
                          ▲ {product.percentage}
                        </span>
                      )}
                      {product.change === "down" && (
                        <span className="text-[11px] font-semibold text-emerald-600 flex items-center gap-0.5">
                          ▼ {product.percentage}
                        </span>
                      )}
                      {product.change === "neutral" && (
                        <span className="text-[11px] font-semibold text-gray-400 flex items-center gap-0.5">
                          ― {product.percentage}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </main>
      </div>

      <Footer />
    </div>
  );
}

// মূল পেজ কম্পোনেন্ট যা Suspense দিয়ে মোড়ানো থাকবে
export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-sm text-gray-500">লোড হচ্ছে...</div>}>
      <CategoryContent params={params} />
    </Suspense>
  );
}