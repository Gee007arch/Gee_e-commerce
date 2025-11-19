import ShoppingbagIcon from '../assets/Icon-Shoppingbag.svg'
import DollarIcon from '../assets/Icon-Sale.svg'
import MoneybagIcon from '../assets/Icon-Moneybag.svg'
import ShopIcon from '../assets/icon_shop.svg'
import Dollar from '../assets/dollar.svg'

const stats = [
  { value: '10.5k', label: 'Sellers active our site', icon: ShopIcon },
  { value: '33k', label: 'Monthly Product Sale', icon: Dollar },
  { value: '45.5k', label: 'Customer active in our site', icon: ShoppingbagIcon },
  { value: '25k', label: 'Annual gross sale in our site', icon: MoneybagIcon },
]

function Qwe() {
  return (
    <section className="bg-white">
      <div className=" mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(({ value, label, icon }, idx) => (
            <div
              key={idx}
              className="group rounded-md border border-gray-200 shadow-sm bg-white hover:bg-[#8644DB] hover:text-white transition-colors duration-200"
            >
              <div className="p-6 flex flex-col items-center">
                <div className="p-3 rounded-full bg-gray-300  transition-colors">
                  <div className=" rounded-full bg-white">
                    <div className="p-3 rounded-full bg-black text-white">
                      <img src={icon} alt="stat icon" className="w-auto" />
                    </div>
                  </div>
                </div>

                <div className="mt-6 text-center space-y-2">
                  <div className="text-3xl md:text-4xl font-bold">{value}</div>
                  <div className="text-sm md:text-base text-gray-700 group-hover:text-white/90">{label}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Qwe
