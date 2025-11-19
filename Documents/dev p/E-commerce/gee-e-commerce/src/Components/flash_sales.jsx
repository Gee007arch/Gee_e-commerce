import React, { useEffect, useState, useRef } from "react";
import { carts } from "./data";
import { ChevronLeft, ChevronRight } from "lucide-react";

const FlashSales = () => {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const scrollRef = useRef(null);
  const products = carts[0].products;

  // 🕒 Set your sale end date here
  const saleEndDate = new Date();
  saleEndDate.setDate(saleEndDate.getDate() + 3); // 3 days from now
  saleEndDate.setHours(23, 59, 59, 999); // Ends at 11:59 PM

  // Countdown Timer (Dynamic)
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = saleEndDate.getTime() - now;

      if (distance <= 0) {
        clearInterval(timer);
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
        return;
      }

      const days = Math.floor(distance / (1000 * 60 * 60 * 24));
      const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Scroll Handlers
  const scrollLeft = () => {
    scrollRef.current.scrollBy({ left: -300, behavior: "smooth" });
  };

  const scrollRight = () => {
    scrollRef.current.scrollBy({ left: 300, behavior: "smooth" });
  };

  return (
    <section className="py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="flex items-end justify-between mb-6">
        <div className="flex items-end gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-block h-11 w-5 rounded-md  bg-purple-600" />
              <span className="text-purple-600 font-bold text-1xl ">Today's</span>
            </div>
            <h1 className="mt-2 text-3xl sm:text-4xl font-bold pt-5 pr-16">Flash Sales</h1>
          </div>

          {/* Countdown beside Flash Sales */}
         <div className="flex items-end gap-3">
            {[
                { key: "days", label: "Days" },
                { key: "hours", label: "Hours" },
                { key: "minutes", label: "Minutes" },
                { key: "seconds", label: "Seconds" },
            ].map((item, idx, arr) => (
                <React.Fragment key={item.key}>
                <div className="text-center font-semibold ">
                    <div className="text-[11px] sm:text-xs text-black mb-1">
                    {item.label}
                    </div>
                    <div className="text-2xl font-bold sm:text-3xl tracking-wider">
                    {String(timeLeft[item.key]).padStart(2, "0")}
                    </div>
                </div>

                {/* blinking colon between numbers */}
                {idx < arr.length - 1 && (
                    <span className="text-2xl sm:text-3xl font-bold  blink">
                    :
                    </span>
                )}
                </React.Fragment>
            ))}
        </div>

        </div>



        {/* Top-right scroll arrows */}
        <div className="flex gap-3">
          <button
            onClick={scrollLeft}
            className="hidden md:inline-flex bg-white border rounded-full shadow-md p-2 hover:bg-gray-100"
            aria-label="Scroll left"
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={scrollRight}
            className="hidden md:inline-flex bg-white border rounded-full shadow-md p-2 hover:bg-gray-100"
            aria-label="Scroll right"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* Product scroller without scrollbar */}
      <div ref={scrollRef} className="flex overflow-x-auto gap-6 scroll-smooth hide-scrollbar">
        {products.map((product) => {
          const reviewCount = product.id % 100; // simple stable count
          return (
            <div
              key={product.id}
              className="group relative min-w-[260px] bg-white rounded-xl border p-4 hover:shadow-md transition duration-200 flex-shrink-0"
            >
              {/* image + badges */}
              <div className="relative">
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="w-full h-48 object-contain bg-gray-100 rounded-lg"
                />
                <span className="absolute top-2 left-2 bg-purple-600 text-white text-xs px-2 py-1 rounded">
                  -{product.discountPercentage}%
                </span>
                <div className="absolute top-2 right-2 flex flex-col gap-2">
                  <button className="bg-white rounded-full p-2 shadow hover:bg-gray-50" aria-label="Wishlist">
                    <svg className="h-4 w-4 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                  <button className="bg-white rounded-full p-2 shadow hover:bg-gray-50" aria-label="Quick view">
                    <svg className="h-4 w-4 text-gray-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* details */}
              <div className="mt-4">
                <h3 className="font-semibold text-gray-800 text-sm mb-2 line-clamp-2">{product.title}</h3>
                <div className="flex items-center gap-2">
                  <p className="text-purple-600 font-bold text-lg">${product.discountedTotal.toFixed(0)}</p>
                  <p className="text-gray-400 line-through text-sm">${product.price}</p>
                </div>
                <div className="mt-2 flex items-center gap-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={"h-4 w-4 " + (i < 4 ? "text-yellow-400" : "text-gray-300")}
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.538 1.118l-2.8-2.034a1 1 0 00-1.176 0l-2.8 2.034c-.783.57-1.838-.197-1.538-1.118l1.07-3.292a1 1 0 00-.364-1.118L3.98 8.72c-.783-.57-.38-1.81.588-1.81h3.462a1 1 0 00.95-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-gray-500 text-xs ml-2">({reviewCount})</span>
                </div>

                {/* hover add to cart */}
                <button className="mt-3 hidden group-hover:block w-full bg-black text-white py-2 rounded-md text-sm">
                  Add To Cart
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* View All Button */}
      <div className="text-center mt-8">
        <button className="bg-purple-600 text-white px-12 py-4 rounded-md hover:bg-purple-700">
          View All Products
        </button>
      </div>
      <br /><br /><br />
      <div className="border-b border-gray-300"></div>
    </section>
  );
};

export default FlashSales;
