import { FaFacebookF, FaInstagram, FaLinkedinIn } from "react-icons/fa";
import { CiTwitter } from "react-icons/ci"; 
import { VscSend } from "react-icons/vsc";

function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8 lg:space-x-5">
          {/* Exclusive / Subscribe */}
          <div className="lg:col-span-1">
            <h2 className="text-2xl font-bold">Exclusive</h2>
            <p className="mt-6 text-lg font-semibold">Subscribe</p>
            <p className="mt-2 text-sm text-gray-300">Get 10% off your first order</p>
            <div className="mt-4 relative w-full max-w-sm">
              <input
                type="email"
                placeholder="Enter your email"
                className="bg-transparent placeholder:text-gray-400 text-white w-full pl-4 pr-10 py-3 border border-white rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <button aria-label="Submit email" className="absolute right-3 top-1/2 -translate-y-1/2">
                <VscSend className="text-white w-5 h-5"/>
              </button>
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold">Support</h3>
            <p className="mt-4 text-sm text-white leading-6">
              111 Bijoy sarani, Dhaka,<br />DH 1515, Bangladesh.
            </p>
            <p className="mt-3 text-sm text-white">exclusive@gmail.com</p>
            <p className="mt-1 text-sm text-white">+88015-88888-9999</p>
          </div>

          {/* Account */}
          <div>
            <h3 className="text-lg font-semibold">Account</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">My Account</a></li>
              <li><a href="#" className="hover:text-white">Login / Register</a></li>
              <li><a href="#" className="hover:text-white">Cart</a></li>
              <li><a href="#" className="hover:text-white">Wishlist</a></li>
              <li><a href="#" className="hover:text-white">Shop</a></li>
            </ul>
          </div>

          {/* Quick Link */}
          <div>
            <h3 className="text-lg font-semibold">Quick Link</h3>
            <ul className="mt-4 space-y-2 text-sm text-gray-300">
              <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-white">Terms Of Use</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Download App */}
          <div>
            <h3 className="text-lg font-semibold">Download App</h3>
            <p className="mt-2 text-xs text-gray-400">Save $3 with App New User Only</p>
            <div className="mt-4 flex md:items-start gap-3">
              <div className="max-md:flex-1">
                <img
                  src="src/assets/qrcode.svg"
                  alt="QR Code"
                  className="md:h-20 md:w-20 w-full h- rounded-sm object-cover"
                />
              </div>
        
              <div className="flex flex-1 flex-col gap-2 justify-between  ">
                <a href="#" className="transition">
                  <img
                    src="src/assets/GooglePlay.svg"
                    alt="Get it on Google Play"
                    className="md:h-9 md:w-auto w-full"
                  />
                </a>
                <a href="#" className="transition">
                  <img
                    src="src/assets/AppStore.svg"
                    alt="Download on the App Store"
                    className="md:h-9 md:w-auto w-full"
                  />
                </a>
              </div>
            </div>
            {/* Social Icons */}
            <div className="mt-5 flex items-center gap-4 text-white justify-between">
              <a href="#" aria-label="Facebook" className="hover:text-gray-300"><FaFacebookF className="w-4 h-4"/></a>
              <a href="#" aria-label="Twitter" className="hover:text-gray-300"><CiTwitter className="w-5 h-5"/></a>
              <a href="#" aria-label="Instagram" className="hover:text-gray-300"><FaInstagram className="w-5 h-5"/></a>
              <a href="#" aria-label="LinkedIn" className="hover:text-gray-300"><FaLinkedinIn className="w-5 h-5"/></a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 border-t border-gray-800 pt-6 text-xs text-gray-400 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Exclusive. All Rights Reserved</p>
          <a
            href="#"
            className="inline-flex items-center gap-1 text-gray-300 hover:text-white"
          >
            Back to top
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4">
              <path d="M12 4l-6 6h4v6h4v-6h4z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
