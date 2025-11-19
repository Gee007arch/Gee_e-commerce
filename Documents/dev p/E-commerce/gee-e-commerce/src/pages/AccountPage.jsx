import React, { useState } from 'react'
import Header from '../Components/header';
import Navbar5 from '../Components/navbar5';
import Footer from '../Components/footer';
import { Link } from 'react-router-dom';

const AccountPage = () => {
  const [form, setForm] = useState({
    firstName: 'Md',
    lastName: 'Rimel',
    email: 'rimel1111@gmail.com',
    address: 'Kingston, 5236, United State',
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  return (
    <div>
      <Header />
      <Navbar5 />
      <div className="border-b border-gray-300"></div>

      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div>
              <Link to="/" className="hover:text-gray-700">Home</Link>
              <span className="mx-2">/</span>
              <span className="text-gray-900">My Account</span>
            </div>
            <div>
              <span>Welcome! </span>
              <Link to="#" className="text-[#8644DB]"> {form.lastName}</Link>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-10">
            <aside>
              <div className="space-y-6 text-gray-900">
                <div>
                  <h3 className="font-semibold">Manage My Account</h3>
                  <ul className="mt-3 space-y-2">
                    <li className="text-[#8644DB]">My Profile</li>
                    <li className="text-gray-500">Address Book</li>
                    <li className="text-gray-500">My Payment Options</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold">My Orders</h3>
                  <ul className="mt-3 space-y-2">
                    <li className="text-gray-500">My Returns</li>
                    <li className="text-gray-500">My Cancellations</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-semibold">My WishList</h3>
                </div>
              </div>
            </aside>

            <div className="lg:col-span-2">
              <div className="bg-white rounded-md border shadow-sm p-6">
                <h2 className="text-[#8644DB] font-semibold text-lg">Edit Your Profile</h2>
                <form className="mt-6 space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="text-sm text-gray-700">First Name</label>
                      <input name="firstName" value={form.firstName} onChange={handleChange} className="mt-2 w-full px-4 py-3 bg-gray-100 rounded-md" />
                    </div>
                    <div>
                      <label className="text-sm text-gray-700">Last Name</label>
                      <input name="lastName" value={form.lastName} onChange={handleChange} className="mt-2 w-full px-4 py-3 bg-gray-100 rounded-md" />
                    </div>
                    <div>
                      <label className="text-sm text-gray-700">Email</label>
                      <input name="email" value={form.email} onChange={handleChange} className="mt-2 w-full px-4 py-3 bg-gray-100 rounded-md" />
                    </div>
                    <div>
                      <label className="text-sm text-gray-700">Address</label>
                      <input name="address" value={form.address} onChange={handleChange} className="mt-2 w-full px-4 py-3 bg-gray-100 rounded-md" />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-gray-900 font-semibold">Password Changes</h3>
                    <input type="password" name="currentPassword" value={form.currentPassword} onChange={handleChange} placeholder="Current Password" className="w-full px-4 py-3 bg-gray-100 rounded-md" />
                    <input type="password" name="newPassword" value={form.newPassword} onChange={handleChange} placeholder="New Password" className="w-full px-4 py-3 bg-gray-100 rounded-md" />
                    <input type="password" name="confirmPassword" value={form.confirmPassword} onChange={handleChange} placeholder="Confirm New Password" className="w-full px-4 py-3 bg-gray-100 rounded-md" />
                  </div>

                  <div className="flex items-center justify-end gap-4">
                    <button type="button" className="text-gray-600">Cancel</button>
                    <button type="submit" className="px-6 py-3 rounded-md bg-[#8644DB] hover:bg-violet-700 text-white">Save Changes</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}

export default AccountPage;