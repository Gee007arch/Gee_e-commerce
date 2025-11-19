import { FaTwitter, FaInstagram, FaLinkedinIn } from 'react-icons/fa'
import shopIcon from '../assets/icon_shop.svg';
import dollarIcon from '../assets/icon-Sale.svg';
import shoppingbagIcon from '../assets/icon-Shoppingbag.svg';
import moneybagIcon from '../assets/icon-Moneybag.svg';
import Qwe from './qwe';

// const stats = [
//   { value: '10.5k', label: 'Sellers active our site', icon: shopIcon },
//   { value: '33k', label: 'Monthly Product Sale', icon: dollarIcon, highlight: true },
//   { value: '45.5k', label: 'Customer active in our site', icon: shoppingbagIcon },
//   { value: '25k', label: 'Annual gross sale in our site', icon: moneybagIcon },
// ]

const Aboutk = () => {
  return (  
    <>
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ value, label, icon, highlight }, idx) => (
            <div
              key={idx}
              className={`rounded-md border hover:bg-[#8644DB] hover:text-white shadow-sm`}
            >
              <div className="p-6 flex flex-col items-center">
                <div className={`hover:bg-[] bg-gray-300 p-2 rounded-full `}> 
                    <div className="bg-black p-3 rounded-full">
                      <img src={icon} alt="" className={`h-6 w-6 fill-white ${highlight ? 'text-white/90' : 'text-white'}`} />
                    </div>                  
                </div>

                <div className="mt-6 text-center space-y-2">
                  <div className="text-4xl font-bold">{value}</div>
                  <div className={`mt-1 text-md`}>{label}</div>
                </div>
              </div>
            </div>
          ))}
        </div> */}

        <Qwe />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: 'Alex Johnson',
              role: 'Founder & Chairman',
              img: 'src/assets/person1.svg',
            },
            {
              name: 'Emma Carter',
              role: 'Managing Director',
              img: 'src/assets/person2.svg',
            },
            {
              name: 'Will Brown',
              role: 'Product Designer',
              img: 'src/assets/person3.svg',
            },
          ].map((m, i) => (
            <div key={i}>
              <div className="bg-gray-100  flex items-center justify-center ">
                <img src={m.img} alt="Team member" className="w-auto" />
              </div>
              <h3 className="mt-6 text-2xl font-semibold text-gray-900">{m.name}</h3>
              <p className="mt-1 text-gray-600">{m.role}</p>
              <div className="mt-4 flex items-center gap-6 text-gray-900">
                <a href="#" aria-label="Twitter" className="hover:text-gray-600"><FaTwitter /></a>
                <a href="#" aria-label="Instagram" className="hover:text-gray-600"><FaInstagram /></a>
                <a href="#" aria-label="LinkedIn" className="hover:text-gray-600"><FaLinkedinIn /></a>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-10 flex justify-center gap-2">
          <span className="h-3 w-3 bg-gray-300 rounded-full"></span>
          <span className="h-3 w-3 bg-gray-300 rounded-full"></span>
          <span className="h-3 w-3 bg-[#8644DB] rounded-full"></span>
          <span className="h-3 w-3 bg-gray-300 rounded-full"></span>
          <span className="h-3 w-3 bg-gray-300 rounded-full"></span>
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
  )
}

export default Aboutk;
