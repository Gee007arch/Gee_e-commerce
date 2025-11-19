function Categories() {
  const items = [
    { name: 'Phones', icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="7" y="2" width="10" height="20" rx="2" /><circle cx="12" cy="19" r="1" />
      </svg>
    ) },
    { name: 'Computers', icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="4" width="18" height="12" rx="2" /><path d="M8 20h8" />
      </svg>
    ) },
    { name: 'SmartWatch', icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="7" y="6" width="10" height="12" rx="2" /><path d="M9 2h6M9 22h6" />
      </svg>
    ) },
    { name: 'Camera', icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="7" width="18" height="13" rx="2" /><circle cx="12" cy="13.5" r="4" /><path d="M7 7l2-3h6l2 3" />
      </svg>
    ) },
    { name: 'HeadPhones', icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 13a8 8 0 0116 0" /><rect x="3" y="12" width="4" height="7" rx="2" /><rect x="17" y="12" width="4" height="7" rx="2" />
      </svg>
    ) },
    { name: 'Gaming', icon: (
      <svg className="h-8 w-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="8" width="18" height="8" rx="4" /><path d="M8 12h0M10 12h0M14 12h0M16 12h0" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ) },
  ];

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Section header */}
      <div className="flex items-start justify-between mb-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block h-11 w-5 rounded-md bg-purple-600" />
            <span className="text-purple-600 font-bold text-1xl">Categories</span>
          </div>
          <h2 className="mt-2 text-2xl sm:text-3xl font-bold">Browse By Category</h2>
        </div>
        <div className="hidden sm:flex items-center gap-3">
          <button aria-label="Prev" className="bg-white border rounded-full shadow p-2 hover:bg-gray-100"><svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 18l-6-6 6-6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
          <button aria-label="Next" className="bg-white border rounded-full shadow p-2 hover:bg-gray-100"><svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" /></svg></button>
        </div>
      </div>

      {/* Categories grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {items.map((c) => (
          <div key={c.name} className="group text-center rounded-xl border bg-white p-6 hover:bg-purple-600 hover:text-white transition">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border">
              {c.icon}
            </div>
            <div className="text-sm sm:text-base font-medium">{c.name}</div>
          </div>
        ))}
      </div>

      {/* subtle divider */}
    
      <br />
      <br />
      <br />
      <div className="border-b border-gray-300"></div>
    </section>
  );
}

export default Categories;