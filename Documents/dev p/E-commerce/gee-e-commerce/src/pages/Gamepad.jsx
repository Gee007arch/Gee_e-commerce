import React, { useMemo, useState } from 'react'
import Header from '../Components/header';
import Navbar5 from '../Components/navbar5';
import Footer from '../Components/footer';
import { Link } from 'react-router-dom';
import { AiFillStar } from 'react-icons/ai';
import { FiTruck, FiRotateCcw, FiHeart, FiMinus, FiPlus } from 'react-icons/fi';
import { carts2 } from '../Components/data2';

const images = [
  'src/assets/gp1.svg',
  'src/assets/gp2.svg',
  'src/assets/gp3.svg',
  'src/assets/gp4.svg',
]

const Gamepad = () => {
  const [selectedImg, setSelectedImg] = useState(images[0])
  const [color, setColor] = useState('white')
  const [size, setSize] = useState('M')
  const [qty, setQty] = useState(2)

  return (
    <div>
      <Header />
      <Navbar5 />
      <div className="border-b border-gray-300"></div>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="text-sm text-gray-500">
            <Link to="/account" className="hover:text-gray-700">Account</Link>
            <span className="mx-2">/</span>
            <Link to="#" className="hover:text-gray-700">Gaming</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Havic HV G-92 Gamepad</span>
          </nav>

          <div className="mt-8 flex lg:justify-between lg:flex-row flex-col gap-10 ">
            <div className="flex gap-6 w-[70%]">
              <div className="col-span-2 flex lg:flex-col gap-4">
                {images.map((src, i) => (
                  <button
                    key={i}
                    // onClick={() => setSelectedImg(src)}
                    className={`bg-gray-100 rounded-md overflow-hidden flex items-center justify-center w-40 ${selectedImg === src ? 'border-gray-400' : 'border-transparent'}`}
                  >
                    <img src={src} alt="thumb" className=" w-auto" />
                  </button>
                ))}
              </div>
              <div className="col-span-10 bg-gray-100 rounded-md overflow-hidden  flex items-center justify-center">
                <img src="src/assets/gamepad.svg" alt="Gamepad" className="w-auto p-10" />
              </div>
            </div>


            <div className='w-[35%] '>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Havic HV G-92 Gamepad</h1>
              <div className="mt-2 flex items-center gap-2">
                <div className="flex text-yellow-400">
                  {Array.from({ length: 5 }).map((_, i) => <AiFillStar key={i} className="h-4 w-4" />)}
                </div>
                <span className="text-sm text-gray-500">(150 Reviews)</span>
                <span className="text-sm text-green-600">| In Stock</span>
              </div>

              <div className="mt-4 text-2xl font-semibold">$192.00</div>
              <p className="mt-3 text-gray-900">
                PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal. Pressure sensitive.
              </p>
              <div className="my-4 border-t"></div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <span className="text-gray-700">Colours:</span>
                  <button onClick={() => setColor('pink')} className={`h-5 w-5 rounded-full border ${color === 'pink' ? 'ring-2 ring-[#8644DB]' : ''}`} style={{ backgroundColor: '#f59fb2' }}></button>
                  <button onClick={() => setColor('blue')} className={`h-5 w-5 rounded-full border ${color === 'blue' ? 'ring-2 ring-[#8644DB]' : ''}`} style={{ backgroundColor: '#60a5fa' }}></button>
                </div>

                <div className="flex items-center gap-4">
                  <span className="text-gray-700">Size:</span>
                  {['XS','S','M','L','XL'].map(s => (
                    <button
                      key={s}
                      onClick={() => setSize(s)}
                      className={`px-4 py-2 rounded-md border ${size === s ? 'bg-[#8644DB] text-white border-transparent' : 'bg-white text-gray-900 border-gray-300'}`}
                    >{s}</button>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-md">
                    <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-2"><FiMinus /></button>
                    <span className="px-4 py-2 w-10 text-center">{String(qty).padStart(2,'0')}</span>
                    <button onClick={() => setQty(q => q + 1)} className="px-3 py-2"><FiPlus /></button>
                  </div>
                  <button className="px-6 py-3 rounded-md bg-[#8644DB] hover:bg-violet-700 text-white">Buy Now</button>
                  <button className="p-3 border rounded-md"><FiHeart className="h-5 w-5" /></button>
                </div>

                <div className="border border-black rounded-sm">
                  <div className=" border-b border-black p-4 flex items-center gap-4">
                    <FiTruck className="h-6 w-6" />
                    <div>
                      <div className="font-semibold">Free Delivery</div>
                      <p className="text-gray-900 text-sm">Enter your postal code for Delivery Availability</p>
                    </div>
                  </div>
                  <div className="p-4 flex items-center gap-4">
                    <FiRotateCcw className="h-6 w-6" />
                    <div>
                      <div className="font-semibold">Return Delivery</div>
                      <p className="text-gray-900 text-sm">Free 30 Days Delivery Returns. Details</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-3 h-7 bg-[#8644DB] rounded"></div>
            <span className="text-[#8644DB] font-semibold">Related Item</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {useMemo(() => (Array.isArray(carts2?.carts) ? carts2.carts.slice(0, 4) : []), []).map((item) => {
              const unitDiscounted = item.quantity && item.discountedTotal ? Number((item.discountedTotal / item.quantity).toFixed(2)) : item.price
              const discountPct = Math.round(item.discountPercentage ?? 0)
              return (
                <div key={item.id} className="group">
                  <div className="relative bg-gray-100 rounded-xl overflow-hidden aspect-square flex items-center justify-center">
                    <div className="absolute top-3 left-3 px-2 py-1 rounded-md bg-[#8644DB] text-white text-xs">-{discountPct}%</div>
                    <button className="absolute top-3 right-3 p-2 rounded-full bg-white shadow">
                      <FiHeart />
                    </button>
                    <img src={item.thumbnail} alt={item.title} className="w-full h-full object-contain p-6" />
                    <div className="absolute bottom-0 left-0 right-0 translate-y-full group-hover:translate-y-0 transition-transform">
                      <button className="w-full bg-black text-white py-2">Add To Cart</button>
                    </div>
                  </div>
                  <div className="mt-4">
                    <h3 className="text-gray-900 font-semibold text-sm sm:text-base line-clamp-2">{item.title}</h3>
                    <div className="mt-2 flex items-center gap-3">
                      <span className="text-[#8644DB] font-semibold">${unitDiscounted}</span>
                      <span className="text-gray-400 line-through text-sm">${item.price}</span>
                    </div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="flex text-yellow-400">
                        {Array.from({ length: 4 }).map((_, i) => <AiFillStar key={i} className="h-4 w-4" />)}
                        <AiFillStar className="h-4 w-4 text-gray-300" />
                      </div>
                      <span className="text-sm text-gray-500">({item.quantity * 22})</span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Gamepad;