import React, { useMemo, useState } from 'react'
import Footer from '../Components/footer';
import Navbar5 from '../Components/navbar5';
import Header from '../Components/header';
import { Link } from 'react-router-dom';
// import { carts } from '../Components/data';


const Checkout = () => {
  const [items] = useState([
    {
      id: 1,
      title: 'LCD Monitor',
      price: 650,
      qty: 1,
      thumbnail: 'src/assets/LCD.svg',
    },
    {
      id: 2,
      title: 'H1 Gamepad',
      price: 550,
      qty: 2,
      thumbnail: 'src/assets/pad.svg',
    },
  ])
  const [method, setMethod] = useState('cod')
  const [coupon, setCoupon] = useState('')
  const [discountPct, setDiscountPct] = useState(0)

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items])
  const discount = useMemo(() => Math.round(subtotal * discountPct) / 100, [subtotal, discountPct])
  const total = useMemo(() => subtotal - discount, [subtotal, discount])
  const fmt = (n) => `$${Number(n).toLocaleString()}`
  const applyCoupon = () => {
    const code = coupon.trim().toUpperCase()
    if (code === 'SAVE10') setDiscountPct(10)
    else if (code === 'SAVE20') setDiscountPct(20)
    else setDiscountPct(0)
  }

  return (
    <div>
      <Header />
      <Navbar5 />
      <div className="border-b border-gray-300"></div>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
          <nav className="text-sm text-gray-500">
            <Link to="/" className="hover:text-gray-700">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/*" className="hover:text-gray-700">My Account</Link>
            <span className="mx-2">/</span>
            <Link to="/*" className="hover:text-gray-700">Product</Link>
            <span className="mx-2">/</span>
            <Link to="/*" className="hover:text-gray-700">View Cart</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Checkout</span>
          </nav>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 ">
            <div className="lg:col-span-2 lg:w-[63%]">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Billing Details</h2>

              <form className="mt-6 space-y-6">
                <div className="grid grid-cols-1 gap-5">
                  <div>
                    <label className="text-sm text-gray-400">First Name*</label>
                    <input type="text" className="mt-2 w-full px-4 py-3 bg-[#F5F5F5] rounded-md focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Company Name</label>
                    <input type="text" className="mt-2 w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Street Address*</label>
                    <input type="text" className="mt-2 w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Apartment, floor, etc. (optional)</label>
                    <input type="text" className="mt-2 w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Town/City*</label>
                    <input type="text" className="mt-2 w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Phone Number*</label>
                    <input type="tel" className="mt-2 w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none" />
                  </div>
                  <div>
                    <label className="text-sm text-gray-400">Email Address*</label>
                    <input type="email" className="mt-2 w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none" />
                  </div>
                  <label className="inline-flex items-center gap-3 text-gray-700">
                    <input type="checkbox" className="h-4 w-4 accent-[#8644DB]" defaultChecked />
                    <span>Save this information for faster check-out next time</span>
                  </label>
                </div>
              </form>
            </div>

            <div>
              <div className="space-y-6 ">
                <main className='pr-16'>
                {items.map(i => (
                  <div key={i.id} className="flex items-center justify-between gap-5">
                    <div className="flex items-center gap-3">
                      <img src={i.thumbnail} alt={i.title} className="h-10 w-10 object-contain" />
                      <span className="text-gray-900">{i.title}</span>
                    </div>
                    <span className="text-gray-900">{fmt(i.price * i.qty)}</span>
                  </div>
                ))}

                <div className=" pt-4 space-y-3">
                  <div className="flex items-center justify-between text-gray-700">
                    <span>Subtotal:</span>
                    <span className="text-gray-900">{fmt(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between text-gray-700 border-t pt-4">
                    <span>Shipping:</span>
                    <span className="text-gray-900">Free</span>
                  </div>
                  {discountPct > 0 && (
                    <div className="flex items-center justify-between text-gray-700">
                      <span>Discount ({discountPct}%):</span>
                      <span className="text-gray-900">-{fmt(discount)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between border-t pt-4">
                    <span className="text-gray-900 font-semibold">Total:</span>
                    <span className="text-gray-900 font-semibold">{fmt(total)}</span>
                  </div>
                </div>

                <div className="space-y-3 my-5">
                  <label className="flex items-center gap-3">
                    <input type="radio" name="method" checked={method === 'bank'} onChange={() => setMethod('bank')} />
                    <span>Bank</span>
                    <img src="src/assets/Bkash.svg" alt="Visa" className="h-5 ml-auto" />
                    <img src="src/assets/Visa.svg" alt="Visa" className="h-5 " />
                    <img src="src/assets/Mastercard.svg" alt="Visa" className="h-5 " />
                    <img src="src/assets/Nagad.svg" alt="Visa" className="h-5 " />
                  </label>
                  <label className="flex items-center gap-3">
                    <input type="radio" name="method" checked={method === 'cod'} onChange={() => setMethod('cod')} />
                    <span>Cash on delivery</span>
                  </label>
                </div>
                </main>

                <div className="flex gap-3">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Coupon Code"
                    className="flex-1 px-4 py-2 border border-black rounded-md"
                  />
                  <button onClick={applyCoupon} className="px-8 py-2 rounded-md bg-[#8644DB] hover:bg-violet-700 text-white">Apply Coupon</button>
                </div>

                <button className=" px-10 py-3 rounded-md bg-[#8644DB] hover:bg-violet-700 text-white">Place Order</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Checkout;