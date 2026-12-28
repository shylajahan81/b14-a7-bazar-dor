export default function Hero() {
  return (
    <section className="bg-white border border-gray-200 rounded-2xl p-6 md:p-12 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8 my-6">
      <div className="space-y-4 max-w-xl">
        <div className="inline-block bg-green-100 text-green-800 text-xs font-semibold px-3 py-1 rounded-full">
          মঙ্গলবার, ৬ অক্টোবর, ২০২৬
        </div>
        
        <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
          আজকের বাজারের দাম এক নজরে
        </h1>
        
        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
          চাল, ডাল, তেল, সবজি, মাছ, মাংস, ডিম ও মসলার দাম — বাজারভিত্তিক বিস্তারিত, গড়, সর্বনিম্ন, সর্বাধিক এবং দামের পরিবর্তন এক জায়গায়।
        </p>
        
        <div className="pt-2">
          <a 
            href="#all-products" 
            className="inline-flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors shadow-sm"
          >
            <span>সব পণ্য দেখুন</span>
          </a>
        </div>
      </div>
      
      {/* Right side image container */}
      <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100 flex items-center justify-center w-full md:w-auto shrink-0">
        <img 
          src="/bazar-hero.png" 
          alt="Bazar Hero Banner" 
          className="w-64 h-64 object-contain"
        />
      </div>
    </section>
  );
}