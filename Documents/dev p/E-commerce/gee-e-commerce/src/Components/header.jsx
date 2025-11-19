function Header() {
  return (
  <header className="bg-black text-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-10 overflow-hidden">
    {/* Left spacer */}
    <div className="flex-1 hidden sm:block"></div>

    {/* Center text */}
    <div className="flex-1 text-center relative">
      {/* Static text for medium+ screens */}
      <p className="text-sm hidden sm:block truncate">
        Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%!
        <a href="#" className="underline font-semibold ml-2">ShopNow</a>
      </p>

      {/* Moving text for small screens */}
      <div className="block sm:hidden whitespace-nowrap animate-slide">
        <span className="text-sm">
          Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! 
          <a href="#" className="underline font-semibold ml-2">ShopNow</a>
        </span>
      </div>
    </div>

    {/* Right language selector */}
    <div className="flex-1 flex justify-end">
      <div className="flex items-center">
        <span className="text-sm">English</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </div>
    </div>
  </div>
</header>

  );
}
export default Header;