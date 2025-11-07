function Header() {
  return (
    <header className="bg-black text-white p-3 relative flex justify-around">
      <div className="text-center text-sm">
        <span>Summer Sale For All Swim Suits And Free Express Delivery - OFF 50%! </span>
        <a href="#" className="underline font-bold">ShopNow</a>
      </div>
      <div className="absolute right-4 top-0 bottom-0 flex items-center text-sm pr-20">
        <span>English</span>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 ml-1" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
        </svg>
      </div>
    </header>
  );
}
export default Header;