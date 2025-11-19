import { Link } from 'react-router-dom'

function About() {
  return (
    <section className="bg-white">
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 mt-10 text-md text-gray-500">
          <Link to="/" className="hover:text-gray-700">Home</Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">About</span>
        </nav>
      <div className="mx-auto max-lg:px-4 py-12">


        <div className="flex flex-col lg:flex-row items-center gap-8">
          <div className="max-lg:w-fullmax-lg:px-4 lg:pl-16 mx-auto">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 text-center lg:text-left">Our Story</h1>
            <div className="mt-8 space-y-6 text-black leading-relaxed max-w-xl text-base sm:text-lg">
              <p>
                Launced in 2015, Exclusive is South Asia’s premier online shopping makterplace with an active presense in Bangladesh. Supported by wide range of tailored marketing, data and service solutions, Exclusive has 10,500 sallers and 300 brands and serves 3 millioons customers across the region. 
              </p>
              <p>
                Exclusive has more than 1 Million products to offer, growing at a very fast. Exclusive offers a diverse assotment in categories ranging  from consumer.
              </p>
            </div>
          </div>

          <div className="w-full lg:w-[45%] flex items-center justify-center max-lg:px-4">
            <img
              src="src/assets/sideimage2.svg"
              alt="Shoppers holding bags"
              className="w-full max-w-md lg:max-w-none object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
