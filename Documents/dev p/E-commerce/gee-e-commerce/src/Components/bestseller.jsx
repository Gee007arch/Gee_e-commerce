import { useState, useEffect } from 'react';
import { carts2 } from './data2';

function BestSeller() {
  const [timeLeft, setTimeLeft] = useState({
    days: 3,
    hours: 23,
    minutes: 19,
    seconds: 56
  });

  // useEffect(() => {
  //   // const timer = setInterval(() => {
  //   //   setTimeLeft(prev => {
  //   //     if (prev.seconds > 0) {
  //   //       return { ...prev, seconds: prev.seconds - 1 };
  //   //     } else if (prev.minutes > 0) {
  //   //       return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
  //   //     } else if (prev.hours > 0) {
  //   //       return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
  //   //     } else if (prev.days > 0) {
  //   //       return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
  //   //     }
  //   //     return prev;
  //   //   });
  //   // }, 1000);

  //   return () => clearInterval(timer);
  // }, []);

  // Prepare products from carts2 data
  const items = Array.isArray(carts2?.carts) ? carts2.carts.slice(0, 4) : [];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, i) => (
      <svg
        key={i}
        className={`w-4 h-4 ${i < Math.floor(rating) ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-4 h-8 bg-purple-600 rounded"></div>
          <span className="text-purple-600 font-bold text-sm sm:text-base">This Month</span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-10 gap-4">
          <h1 className="text-3xl sm:text-5xl font-bold text-gray-900 tracking-tight">Best Selling Products</h1>
          <button className="bg-purple-600 hover:bg-purple-700 text-white px-12 py-3 rounded-md font-semibold transition-colors">
            View All
          </button>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {items.map((item) => {
            const unitDiscounted = item.quantity && item.discountedTotal ? Number((item.discountedTotal / item.quantity).toFixed(2)) : item.price;
            const discountPct = Math.round(item.discountPercentage ?? 0);
            return (
              <div key={item.id} className="group">
              {/* Product Card */}
              <div className="relative aspect-square rounded-xl bg-gray-100 flex items-center justify-center overflow-hidden">
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className="w-full h-full object-contain p-6"
                />
                {/* Action Icons */}
                <div className="absolute top-4 right-4 flex flex-col gap-2">
                  <button className="w-9 h-9 rounded-full bg-white shadow-md grid place-items-center hover:shadow-lg transition">
                    {/* Heart Icon */}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-gray-700">
                      <path d="M12 21s-6.716-4.25-9.2-7.2C.566 11.6 2.2 7 6.4 7c2 0 3.2 1.2 3.6 2 .4-.8 1.6-2 3.6-2 4.2 0 5.834 4.6 3.6 6.8C18.716 16.75 12 21 12 21z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </svg>
                  </button>
                  <button className="w-9 h-9 rounded-full bg-white shadow-md grid place-items-center hover:shadow-lg transition">
                    {/* Eye Icon */}
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="text-gray-700">
                      <path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                      <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.5" fill="none"/>
                    </svg>
                  </button>
                </div>

              </div>

              {/* Product Info */}
              <div className="px-2 sm:px-0 mt-4">
                <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2 line-clamp-2">
                  {item.title}
                </h3>
                
                {/* Rating */}
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex text-yellow-400">
                    {renderStars(4.5)}
                  </div>
                  <span className="text-sm text-gray-500">(65)</span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <span className="text-base sm:text-lg font-bold text-purple-600">
                    ${unitDiscounted}
                  </span>
                  <span className="text-sm text-gray-400 line-through">
                    ${item.price}
                  </span>
                </div>
              </div>
            </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default BestSeller;