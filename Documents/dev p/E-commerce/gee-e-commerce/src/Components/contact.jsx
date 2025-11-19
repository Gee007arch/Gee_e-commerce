import { Link } from 'react-router-dom'
import { FiPhone, FiMail } from 'react-icons/fi'

const Contact = () => {
  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <nav className="text-sm text-gray-500">
          <Link to="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">Contact</span>
        </nav>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg border-4 border-gray-100 shadow-sm p-6">
            <div className="flex items-center gap-4">
              <div className="bg-violet-600 text-white rounded-full p-3">
                <FiPhone className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Call To Us</h3>
              </div>
            </div>
            <div className='py-4 space-y-3 text-black font-semibold'> 
              <p className="mt-2 text-sm">We are available 24/7, 7 days a week.</p>
              <p className="mt-2 text-sm">Phone: +8801611112222</p>
            </div>
   
            <div className="my-6 border-t border-gray-800"></div>

            <div className="flex items-center gap-4">
              <div className="bg-violet-600 text-white rounded-full p-3">
                <FiMail className="h-4 w-4" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-900">Write To Us</h3>
              </div>
            </div>
            <div className='py-4 space-y-3 font-medium text-gray-800'> 
              <p className="mt-2 text-sm">Fill out our form and we will contact you within 24 hours.</p>
              <p className="mt-3 text-sm">Emails: customer@exclusive.com</p>
              <p className="mt-1 text-sm">Emails: support@exclusive.com</p>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white rounded-lg border-4 border-gray-100 shadow-sm p-6">
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <input type="text" placeholder="Your Name *" className="w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none" />
                <input type="email" placeholder="Your Email *" className="w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none" />
                <input type="tel" placeholder="Your Phone *" className="w-full px-4 py-3 bg-gray-100 rounded-md focus:outline-none" />
              </div>
              <textarea placeholder="Your Message" rows="6" className="w-full px-4 py-6 bg-gray-100 rounded-md focus:outline-none"></textarea>
              <div className="flex justify-end">
                <button type="submit" className="px-10 py-3 bg-violet-600 hover:bg-violet-700 text-white rounded-md">Send Message</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact;
