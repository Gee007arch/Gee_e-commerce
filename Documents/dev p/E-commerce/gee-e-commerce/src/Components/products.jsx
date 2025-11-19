import React from 'react';
import { carts2 } from './data2';

// Inline icons to avoid external dependencies
const HeartIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" {...props}>
    <path d="M12 21s-6.8-4.3-9.3-7.3C.6 11.6 2.2 7 6.4 7c2 0 3.2 1.2 3.6 2 .4-.8 1.6-2 3.6-2 4.2 0 5.8 4.6 3.6 6.8C18.8 16.7 12 21 12 21z" stroke="currentColor" strokeWidth="1.5" fill="none" />
  </svg>
);
const EyeIcon = (props) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" {...props}>
    <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke="currentColor" strokeWidth="1.5" fill="none" />
    <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" fill="none" />
  </svg>
);
const StarIcon = ({ filled }) => (
  <svg viewBox="0 0 20 20" width="16" height="16" className={filled ? 'text-yellow-400' : 'text-gray-300'} fill="currentColor">
    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
  </svg>
);

// Derive products from carts2 JSON
const items = Array.isArray(carts2?.carts) ? carts2.carts.slice(0, 8) : [];

function Products() {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="inline-block h-11 w-5 rounded-md bg-purple-600" />
          <span className="text-purple-600 font-bold text-1xl">Our Products</span>
        </div>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900">Explore Our Products</h2>
          {/*arrow buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <button className="w-10 h-10 rounded-full bg-white shadow grid place-items-center hover:shadow-md">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-gray-700">
                <path d="M15 6l-6 6 6 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button className="w-10 h-10 rounded-full bg-white shadow grid place-items-center hover:shadow-md">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-gray-700">
                <path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((p, idx) => {
            const unitDiscounted = p.quantity && p.discountedTotal ? Number((p.discountedTotal / p.quantity).toFixed(2)) : p.price;
            const discountPct = Math.round(p.discountPercentage ?? 0);
            const ctaVisible = idx === 1; // show CTA on second card to mimic screenshot
            return (
            <div key={p.id}>
              <div className="relative aspect-square rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden">
                {discountPct >= 15 && (
                  <span className="absolute top-3 left-3 text-xs px-2 py-1 rounded bg-[#00FF66] text-white">NEW</span>
                )}

                <img src={p.thumbnail} alt={p.title} className="w-full h-full object-contain p-6" />

                {/* action icons */}
                <div className="absolute top-3 right-3 flex flex-col gap-2">
                  <button className="w-9 h-9 rounded-full bg-white shadow grid place-items-center hover:shadow-md">
                    <HeartIcon className="text-gray-700" />
                  </button>
                  <button className="w-9 h-9 rounded-full bg-white shadow grid place-items-center hover:shadow-md">
                    <EyeIcon className="text-gray-700" />
                  </button>
                </div>

                {/* add to cart overlay */}
                <div className={`absolute left-1/2 -translate-x-1/2 bottom-3 transition ${ctaVisible ? '' : 'opacity-0 group-hover:opacity-100'}`}>
                  <button className="bg-black text-white text-sm px-8 py-2 rounded">Add To Cart</button>
                </div>
              </div>

              {/* Info */}
              <div className="mt-4">
                <h3 className="text-sm sm:text-base font-medium text-gray-900">{p.title}</h3>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-purple-600 font-semibold">${unitDiscounted}</span>
                  <span className="text-gray-400 line-through">${p.price}</span>
                </div>
                <div className="mt-2 flex items-center gap-1">
                  {[0,1,2,3,4].map((i) => (
                    <StarIcon key={i} filled={i < 4} />
                  ))}
                  <span className="ml-2 text-sm text-gray-500">(65)</span>
                </div>
                {/* Optional color dots (not present in carts2) */}
              </div>
            </div>
          );})}
        </div>

        {/* footer button */}
        <div className="mt-10 flex justify-center">
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-12 py-4 rounded-md font-semibold">View All Products</button>
        </div>
      </div>
    </section>
  );
}

export default Products;