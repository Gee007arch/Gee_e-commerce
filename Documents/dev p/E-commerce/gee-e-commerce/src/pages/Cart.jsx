import React, { useMemo, useState } from 'react'
import Header from '../Components/header';
import Navbar5 from '../Components/navbar5';
import Footer from '../Components/footer';
import { Link } from 'react-router-dom';
import { FiX } from 'react-icons/fi';
import { carts } from '../Components/data';

const initialItems = carts[0]?.products?.slice(0, 2)?.map(p => ({
  id: p.id,
  title: p.title,
  price: Number(p.price),
  qty: Number(p.quantity ?? 1),
  thumbnail: p.thumbnail,
})) ?? []

const Cart = () => {
  const [items, setItems] = useState(initialItems)
  const [coupon, setCoupon] = useState('')
  const [discountPct, setDiscountPct] = useState(0)

  const subtotal = useMemo(() => items.reduce((s, i) => s + i.price * i.qty, 0), [items])
  const discount = useMemo(() => Math.round(subtotal * discountPct) / 100, [subtotal, discountPct])
  const total = useMemo(() => subtotal - discount, [subtotal, discount])

  const fmt = (n) => `$${Number(n).toLocaleString()}`

  const updateQty = (id, qty) => {
    setItems(prev => prev.map(i => i.id === id ? { ...i, qty } : i))
  }
  const removeItem = (id) => setItems(prev => prev.filter(i => i.id !== id))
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <nav className="text-sm text-gray-500">
            <Link to="/" className="hover:text-gray-700">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Cart</span>
          </nav>

          <div className="mt-8 w-full">
            <div className="hidden md:grid grid-cols-12 items-center text-gray-600 px-6 py-4 bg-white rounded-md border">
              <div className="col-span-6">Product</div>
              <div className="col-span-2">Price</div>
              <div className="col-span-2">Quantity</div>
              <div className="col-span-2">Subtotal</div>
            </div>

            <div className="space-y-4 mt-4">
              {items.map(i => (
                <div key={i.id} className="grid grid-cols-1 md:grid-cols-12 items-center gap-4 px-4 md:px-6 py-4 bg-white rounded-md border">
                  <div className="md:col-span-6 flex items-center gap-4">
                    <div className="relative">
                      <button onClick={() => removeItem(i.id)} className="absolute -left-2 -top-2 bg-[#8644DB] text-white rounded-full h-6 w-6 flex items-center justify-center">
                        <FiX className="h-4 w-4" />
                      </button>
                      <img src={i.thumbnail} alt={i.title} className="h-14 w-14 object-contain" />
                    </div>
                    <span className="text-gray-900 font-medium">{i.title}</span>
                  </div>
                  <div className="md:col-span-2 text-gray-900">{fmt(i.price)}</div>
                  <div className="md:col-span-2">
                    <select
                      value={i.qty}
                      onChange={(e) => updateQty(i.id, Number(e.target.value))}
                      className="w-20 border rounded-md px-3 py-2"
                    >
                      {Array.from({ length: 10 }).map((_, n) => (
                        <option key={n + 1} value={n + 1}>{String(n + 1).padStart(2, '0')}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2 text-gray-900">{fmt(i.price * i.qty)}</div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between">
              <Link to="/" className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Return To Shop</Link>
              <button className="px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-50">Update Cart</button>
            </div>

            <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 flex gap-4">
                <input
                  type="text"
                  value={coupon}
                  onChange={(e) => setCoupon(e.target.value)}
                  placeholder="Coupon Code"
                  className=" px-4 py-4 lg:py-7 border  border-black rounded-md h-2"
                />
                <button onClick={applyCoupon} className="px-8  lg:py-7 flex items-center h-2 rounded-md bg-[#8644DB] hover:bg-violet-700 text-white">Apply Coupon</button>
              </div>

              <div className="border rounded-md p-6">
                <h3 className="text-lg font-semibold">Cart Total</h3>
                <div className="mt-4 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-600">Subtotal:</span>
                    <span className="text-gray-900">{fmt(subtotal)}</span>
                  </div>
                  <div className="flex items-center justify-between border-t pt-4">
                    <span className="text-gray-600">Shipping:</span>
                    <span className="text-gray-900">Free</span>
                  </div>
                  {discountPct > 0 && (
                    <div className="flex items-center justify-between">
                      <span className="text-gray-600">Discount ({discountPct}%):</span>
                      <span className="text-gray-900">-{fmt(discount)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between border-t pt-4">
                    <span className="text-gray-900 font-semibold">Total:</span>
                    <span className="text-gray-900 font-semibold">{fmt(total)}</span>
                  </div>
                </div>
                <Link to="/checkout" ><button className="my-6 w-full px-6 py-3 rounded-md bg-[#8644DB] hover:bg-violet-700 text-white">Process to checkout</button></Link>
                
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default Cart;
