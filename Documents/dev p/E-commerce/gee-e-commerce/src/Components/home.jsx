function Home() {
  const categories = [
    "Woman's Fashion",
    "Men's Fashion",
    'Electronics',
    'Home & Lifestyle',
    'Medicine',
    'Sports & Outdoor',
    "Baby's & Toys",
    'Groceries & Pets',
    'Health & Beauty',
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar categories */}
        <aside className="hidden lg:block lg:col-span-3 border-r pr-6">
          <ul className="space-y-4">
            {categories.map((cat, index) => (
              <li key={cat} className="flex items-center justify-between text-gray-800">
                <span className="text-m text-black">{cat}</span>
                {index < 2 && (
                  <svg className="h-4 w-4 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                )}
              </li>
            ))}
          </ul>
        </aside>

        {/* Hero banner */}
        <div className="lg:col-span-9">
          <div className="bg-black rounded-md overflow-hidden">
            <div className="grid md:grid-cols-2 items-center">
              {/* Text side */}
              <div className="px-6 mb-10 sm:px-10 py-10 text-white">
                <div className="flex items-center gap-2 mb-4">
                    <img src="/src/assets/apple.png" alt="apple icon" />
                    <p className="text-sm pt-1 pl-4">iPhone 14 Series</p>
                </div>
                
                <div className="flex flex-col space-y-3 sm:text-4xl md:text-5xl font-semibold leading-tight mb-6">
                 <span className="text-5xl">Up to 10%</span> 
                 <span className="text-5xl">off Voucher</span>
                </div>
                <a href="#" className="inline-flex items-center gap-2 text-white border-b border-white/70 pb-1">
                  <span className="">Shop Now</span>
                  <img src="/src/assets/arrowright.png" alt="right pointed arrow" className="align-middle pt-1 text-white" />
                  {/* <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg> */}
                </a>
              </div>

              {/* Image side */}
              <div className="relative pr-6 pl-6 pt-5 md:pl-0">
                <img
                  src="/src/assets/home.png"
                  alt="Hero"
                  className="mx-auto max-h-72 sm:max-h-80 md:max-h-[22rem] object-contain"
                //   onError={(e) => {
                //     // graceful fallback to a placeholder block if image is missing
                //     e.currentTarget.style.display = 'none';
                //     const parent = e.currentTarget.parentElement;
                //     if (parent) {
                //       const div = document.createElement('div');
                //       div.className = 'mx-auto h-72 sm:h-80 md:h-[22rem] w-full max-w-md rounded-md bg-gradient-to-br from-purple-400/40 to-gray-700/60';
                //       parent.appendChild(div);
                //     }
                //   }}
                />
              </div>
            </div>

            {/* Carousel dots */}
            <div className="flex justify-center gap-3 px-6 sm:px-10 pb-6 ">
              {[0, 1, 2, 3, 4].map((i) => (
                <span
                  key={i}
                  className={
                    'h-2 w-2 rounded-full ' + (i === 2 ? 'bg-purple-400' : 'bg-white/50')
                  }
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;