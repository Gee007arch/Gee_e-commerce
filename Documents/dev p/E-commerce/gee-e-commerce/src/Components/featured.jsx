 import ps5Img from '../assets/ps5.png';
 import ladyImg from '../assets/lady.jpg';
 import speakerImg from '../assets/speaker.png';
 import gucciImg from '../assets/gucci.png';
  const Featured = () => {
  return (
    <>
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div className="inline-block h-8 w-4 rounded-md bg-purple-600" />
          <span className="text-purple-600 font-bold text-base">Featured</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 mb-8">New Arrival</h2>

        {/* Grid layout to match the reference image */}
        <div className="grid grid-cols-1 lg:grid-cols-2 lg:grid-rows-2 lg:gap-0 gap-3">
          {/* Left: PS5 card spanning two rows */}
          <div className="relative shadow bg-black lg:row-span-2 h-[570px] lg:h-[600px] lg:w-[590px] flex items-end justify-center">
            <img src={ps5Img} alt="PlayStation 5" className="w-auto h-auto object-contain " />
            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 text-white">
              <h3 className="text-2xl font-bold">PlayStation 5</h3>
              <p className="text-sm max-w-xs mt-2">Black and White version of the PS5 coming out on sale.</p>
              <a href="#" className="mt-3 inline-block font-semibold underline underline-offset-2 decoration-white/90">Shop Now</a>
            </div>
          </div>

          {/* Top-right: Women's Collections (use f2.jpg when available) */}
          <div className="relative shadow overflow-hidden bg-black h-[280px] flex items-center justify-end">
            <img src={ladyImg} alt="Women's Collections" className="w-auto h-auto object-cover grayscale" />
            <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 text-white">
              <h3 className="text-2xl font-bold">Women's Collections</h3>
              <p className="text-sm max-w-xs mt-2">Featured woman collections that give you another vibe.</p>
              <a href="#" className="mt-3 inline-block font-semibold underline underline-offset-2 decoration-white/90">Shop Now</a>
            </div>
          </div>

          {/* Bottom-right: two small cards side-by-side */}
          <div className="flex lg:flex-row lg:justify-between max-lg:space-y-4 flex-col ">
            <div className="relative shadow  bg-black bg-opacity-85 h-[300px] lg:w-[300px] w-auto flex items-center justify-center">
              <img src={speakerImg} alt="Speakers" className="w-auto h-auto object-contain" />
              <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 text-white">
                <h3 className="text-2xl font-bold">Speakers</h3>
                <p className="text-sm max-w-xs mt-2">Amazon wireless speakers</p>
                <a href="#" className="mt-3 inline-block font-semibold underline underline-offset-2 decoration-white/90">Shop Now</a>
              </div>
            </div>
            <div className="relative shadow  bg-black bg-opacity-85 h-[300px] lg:w-[300px] w-auto flex items-center justify-center">
              <img src={gucciImg} alt="Perfume" className="w-auto h-auto object-contain" />
              <div className="absolute bottom-6 left-6 sm:bottom-8 sm:left-8 text-white">
                <h3 className="text-2xl font-bold">Perfume</h3>
                <p className="text-sm max-w-xs mt-2">GUCCI INTENSE OUD EDP</p>
                <a href="#" className="mt-3 inline-block font-semibold underline underline-offset-2 decoration-white/90">Shop Now</a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section className="bg-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Benefits row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 items-start text-center">
          {/* Free and Fast Delivery */}
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
                  {/* Truck icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    className="w-6 h-6"
                    aria-hidden="true"
                  >
                    <path d="M3 7h10v8H3zM13 9h4l3 3v3h-7V9z" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="7" cy="17" r="2" />
                    <circle cx="17" cy="17" r="2" />
                  </svg>
                </div>
              </div>
            </div>
            <h3 className="mt-4 text-lg md:text-xl font-semibold tracking-wide">FREE AND FAST DELIVERY</h3>
            <p className="mt-2 text-base text-gray-600">Free delivery for all orders over $140</p>
          </div>

          {/* 24/7 Customer Service */}
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
                  {/* Headset icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    className="w-6 h-6"
                    aria-hidden="true"
                  >
                    <path d="M4 12a8 8 0 0116 0v4a2 2 0 01-2 2h-2v-4h4M6 18H5a2 2 0 01-2-2v-4h4v4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
            <h3 className="mt-4 text-lg md:text-xl font-semibold tracking-wide">24/7 CUSTOMER SERVICE</h3>
            <p className="mt-2 text-base text-gray-600">Friendly 24/7 customer support</p>
          </div>

          {/* Money Back Guarantee */}
          <div className="flex flex-col items-center">
            <div className="flex items-center justify-center">
              <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center">
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
                  {/* Shield check icon */}
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="white"
                    strokeWidth="2"
                    className="w-6 h-6"
                    aria-hidden="true"
                  >
                    <path d="M12 2l7 4v5c0 5-3.5 9-7 11-3.5-2-7-6-7-11V6l7-4z" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9.5 12.5l2 2 3.5-3.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
              </div>
            </div>
            <h3 className="mt-4 text-lg md:text-xl font-semibold tracking-wide">MONEY BACK GUARANTEE</h3>
            <p className="mt-2 text-base text-gray-600">We return money within 30 days</p>
          </div>
        </div>
      </div>
    </section>

    </>
  );
};

export default Featured;

