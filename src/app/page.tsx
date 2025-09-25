// src/app/page.tsx
export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 text-gray-900">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-20">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h1 className="text-5xl md:text-6xl font-extrabold">Welcome to DreamTech</h1>
          <p className="mt-6 text-lg md:text-xl max-w-2xl mx-auto text-gray-200">
            We build modern websites and applications that inspire, connect, and grow businesses.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <a href="/about" className="px-6 py-3 bg-white text-indigo-600 font-medium rounded-lg hover:bg-gray-100">
              Learn More
            </a>
            <a href="/contact" className="px-6 py-3 bg-indigo-500 text-white font-medium rounded-lg hover:bg-indigo-700">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">Our Services</h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-600">Web Development</h3>
            <p className="mt-3 text-gray-600">
              Custom websites built with modern frameworks like Next.js and React.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-600">UI/UX Design</h3>
            <p className="mt-3 text-gray-600">
              Beautiful and user-friendly designs that enhance user experience.
            </p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow hover:shadow-lg transition">
            <h3 className="text-xl font-semibold text-indigo-600">Digital Marketing</h3>
            <p className="mt-3 text-gray-600">
              Grow your business with SEO, social media, and online marketing campaigns.
            </p>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-gray-100 py-20">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-3xl font-bold">About Us</h2>
            <p className="mt-4 text-gray-700">
              At DreamTech, we are passionate about building solutions that transform businesses.
              Our team of experts works with the latest technologies to deliver innovative and scalable products.
            </p>
            <a href="/about" className="mt-6 inline-block px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
              Read More
            </a>
          </div>
          <div>
            <img
              src="https://images.unsplash.com/photo-1581092334560-27a08c5a7e9a"
              alt="Team working"
              className="rounded-xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center">Why Choose Us?</h2>
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-indigo-50 p-8 rounded-xl">
            <h3 className="text-lg font-semibold text-indigo-700">Innovative Solutions</h3>
            <p className="mt-3 text-gray-600">
              We bring creative and modern solutions to every project.
            </p>
          </div>
          <div className="bg-indigo-50 p-8 rounded-xl">
            <h3 className="text-lg font-semibold text-indigo-700">Dedicated Support</h3>
            <p className="mt-3 text-gray-600">
              Our team is always ready to help you at every step.
            </p>
          </div>
          <div className="bg-indigo-50 p-8 rounded-xl">
            <h3 className="text-lg font-semibold text-indigo-700">Proven Experience</h3>
            <p className="mt-3 text-gray-600">
              With years of expertise, we deliver reliable results.
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-10">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} DreamTech. All Rights Reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="/about" className="hover:text-white">About</a>
            <a href="/services" className="hover:text-white">Services</a>
            <a href="/contact" className="hover:text-white">Contact</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
