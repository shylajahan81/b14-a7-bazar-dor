import Link from 'next/link';

export default function ProductCard({ product }: { product: any }) {
  const isIncreased = product.change?.includes("▲");
  const isDecreased = product.change?.includes("▼");

  let badgeColor = "bg-gray-100 text-gray-700";
  if (isIncreased) badgeColor = "bg-red-100 text-red-600";
  if (isDecreased) badgeColor = "bg-green-100 text-green-600";

  return (
    <Link 
      href={`/products/${product.id || 1}`}
      className="bg-white border border-gray-200 rounded-xl p-4 shadow-xs hover:shadow-md transition-all flex flex-col justify-between"
    >
      <div>
        <div className="text-3xl mb-3">{product.icon || "🌾"}</div>
        <h3 className="font-bold text-gray-900 text-base mb-1">{product.nameBn || product.name}</h3>
        <p className="text-xs text-gray-500 mb-3">{product.unit || "প্রতি কেজি"}</p>
      </div>

      <div className="flex items-center justify-between border-t pt-3 mt-2">
        <div>
          <span className="text-xs text-gray-500 block">আজকের দাম</span>
          <span className="font-bold text-gray-900 text-sm">{product.price} টাকা</span>
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-md ${badgeColor}`}>
          {product.change}
        </span>
      </div>
    </Link>
  );
}

