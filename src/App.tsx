import React, { useEffect, useState } from "react";

const App = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    // Scroll or other animation hooks can go here too
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="font-sans bg-[#fafafa] text-[#090909]">
      {/* Hero Section */}
      <section
        id="home"
        className="relative flex items-center justify-center h-[100vh] bg-cover bg-center"
        style={{
          backgroundImage: "url('image1.avif')",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 z-10"></div>
        <div className="relative z-20 text-center text-white max-w-2xl mx-auto">
          <h1 className="text-5xl font-bold mb-6">Larisa Hotels Resorts</h1>
          <p className="text-lg mb-4">Crafting a Digital Home for Luxury Hospitality</p>
          <div className="flex gap-4 justify-center mb-6 flex-wrap">
            <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full font-semibold border border-[#d4af37]">Website Design Development</span>
            <span className="bg-white bg-opacity-20 px-4 py-2 rounded-full font-semibold border border-[#d4af37]">Hospitality Industry</span>
          </div>
          <div className="flex gap-4 justify-center mt-4 flex-wrap">
            <a href="https://larisahotelsandresorts.com" target="_blank" rel="noopener noreferrer"
              className="bg-[#d4af37] text-white px-8 py-4 rounded font-bold shadow hover:scale-105 transition-transform"
            >
              View Live Site
            </a>
            <button
              className="bg-transparent border-2 border-[#d4af37] text-[#d4af37] px-6 py-4 rounded font-bold hover:bg-[#d4af37] hover:text-white transition"
              onClick={openModal}
            >
              Start Your Project
            </button>
          </div>
        </div>
      </section>

      {/* Challenge Section */}
      <section id="challenge" className="relative min-h-[100vh] flex items-center justify-center overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute inset-0 w-full h-full object-cover opacity-70 z-0"
        >
          <source src="video1.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        <div className="absolute inset-0 bg-black bg-opacity-40 z-10"></div>
        <div className="relative z-20 max-w-3xl mx-auto text-center text-white backdrop-blur-md bg-black bg-opacity-60 p-12 rounded-xl shadow-lg">
          <h2 className="text-3xl font-bold mb-4">The Challenge</h2>
          <p className="text-lg mb-4">
            Building an online home worthy of a luxury hospitality brand
          </p>
          <div className="bg-white bg-opacity-10 rounded-xl p-6 mt-6 shadow">
            <h3 className="text-xl font-bold mb-2">Project Overview</h3>
            <ul className="list-disc list-inside text-left max-w-xl mx-auto">
              <li>Create a premium digital presence reflecting luxury hospitality</li>
              <li>Design an intuitive website that tells the Larisa story</li>
              <li>Optimize for conversions and guest bookings</li>
              <li>Ensure exceptional brand experience across all touchpoints</li>
              <li>Implement strong SEO foundations for visibility</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section
        id="solution"
        className="h-[500px] w-full"
        style={{
    backgroundImage: "url('image2.avif')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
        <div className="max-w-3xl mx-auto p-6 bg-white bg-opacity-90 rounded-lg shadow-lg relative overflow-hidden">
          <h2 className="text-4xl font-extrabold mb-6 text-[#1E40AF] drop-shadow-lg animate-pulse">
            Our Solution
          </h2>
          <p className="text-lg text-gray-700 leading-relaxed">
            <span className="font-semibold">
              Premium design meets advanced technology.
            </span>{" "}
            Creating your website with RedHoney is a simple, intuitive process.
            Our experts curated web designs customized specifically for Larisa's
            luxury hospitality brand.{" "}
            <span className="italic text-[#1E40AF]">
              Built with cutting-edge web technologies to ensure a high-quality
              website that performs flawlessly across all devices and platforms.
            </span>
          </p>

          <svg
            className="absolute top-0 right-0 w-32 h-32 opacity-20 animate-spin-slow"
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <circle
              cx="50"
              cy="50"
              r="40"
              stroke="#d4af37"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray="62.8319 62.8319"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                repeatCount="indefinite"
                dur="20s"
                from="0 50 50"
                to="360 50 50"
              />
            </circle>
          </svg>
        </div>
      </section>

      {/* Mockup Section */}
      <section id="mockup" className="py-20 bg-[#fafafa] text-center">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10">
            <h2 className="text-3xl font-bold mb-3 text-[#e14b2a]">Design Showcase</h2>
            <p className="text-lg mb-8 text-[#444]">Responsive design that looks stunning on every device</p>
          </div>
          <div className="flex flex-col gap-12 items-center">
            <div className="flex flex-col md:flex-row gap-8 items-center justify-center">
              <div className="mockup-laptop bg-[#1a1a1a] rounded-xl p-6 shadow-2xl max-w-xl relative">
                <div className="mockup-screen rounded-md overflow-hidden bg-black">
                  <img src="final.png" alt="Larisa Hotels Desktop View" className="mockup-img w-full h-full object-contain" />
                </div>
              </div>
              <div className="mockup-laptop bg-[#1a1a1a] rounded-xl p-6 shadow-2xl max-w-xl relative transform rotate-6 hover:scale-105 transition duration-300">
                <div className="mockup-screen rounded-md overflow-hidden bg-black">
                  <img src="final2.png" alt="Desktop View Tilted" className="mockup-img w-full h-full object-contain" />
                </div>
              </div>
            </div>
            <div className="flex gap-10 flex-wrap justify-center items-center mt-10">
              <div className="mockup-phone bg-[#1a1a1a] rounded-[40px] p-4 shadow-lg max-w-xs">
                <div className="mockup-phone-screen bg-black rounded-[30px] min-h-[500px] flex items-center justify-center overflow-hidden">
                  <img src="mobile.png" alt="Larisa Hotels Mobile View" className="mockup-img w-full h-full object-contain" />
                </div>
              </div>
              <div className="mockup-phone bg-[#1a1a1a] rounded-[40px] p-4 shadow-lg max-w-xs transform rotate-6 hover:scale-105 transition duration-300">
                <div className="mockup-phone-screen bg-black rounded-[30px] min-h-[500px] flex items-center justify-center overflow-hidden">
                  <img src="mobile2.png" alt="Mobile View Tilted" className="mockup-img w-full h-full object-contain" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section
        id="features"
        className="py-20 bg-[#fafafa] text-center relative"
        style={{
          backgroundImage: "url('image2.avif')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-40 z-0"></div>
        <div className="max-w-5xl mx-auto relative z-10">
          <h2 className="text-3xl font-semibold mb-6">Features</h2>
          <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
            <div className="p-8 rounded shadow bg-white bg-opacity-90">
              <h3 className="text-xl font-semibold mb-2 text-[#1E40AF]">Responsive Design</h3>
              <p>Every element crafted with care, like building a home.<br />Flawless experience on smartphones, tablets, and desktops.</p>
            </div>
            <div className="p-8 rounded shadow bg-white bg-opacity-90">
              <h3 className="text-xl font-semibold mb-2 text-[#1E40AF]">Lightning Performance</h3>
              <p>Lightning-fast loading for optimal user experience.<br />Built to rank and be discovered by your audience.</p>
            </div>
            <div className="p-8 rounded shadow bg-white bg-opacity-90">
              <h3 className="text-xl font-semibold mb-2 text-[#1E40AF]">Exceptional Design</h3>
              <p>Exceptional design that elevates your brand.</p>
            </div>
            <div className="p-8 rounded shadow bg-white bg-opacity-90">
              <h3 className="text-xl font-semibold mb-2 text-[#1E40AF]">Premium Tech</h3>
              <p>We create premium designs and technology. Let us craft your online home.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="py-16 bg-[#1E40AF] text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to Elevate Your Brand?</h2>
        <p className="mb-6">Let us design your online home!</p>
        <button className="bg-white text-[#1E40AF] px-8 py-4 rounded text-lg font-semibold shadow hover:bg-[#ffd966] transition" onClick={openModal}>
          Contact Us
        </button>
      </section>

      {/* Footer Section */}
      <footer className="bg-[#121212] text-white py-8 text-center">
        <div className="max-w-4xl mx-auto">
          <p>&copy; {new Date().getFullYear()} Larisa Hotels & Resorts. All rights reserved.</p>
        </div>
      </footer>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-60 z-50 transition-all">
          <div className="bg-white p-8 rounded shadow-lg max-w-lg w-full relative">
            <h3 className="text-2xl font-semibold mb-4 text-[#d4af37]">Get in Touch</h3>
            <button className="absolute top-4 right-4 text-[#d4af37] text-xl font-bold" onClick={closeModal}>×</button>
            <form>
              <input className="mb-4 block w-full p-2 border rounded" placeholder="Name" />
              <input className="mb-4 block w-full p-2 border rounded" placeholder="Email" />
              <textarea className="mb-4 block w-full p-2 border rounded" placeholder="Message" rows={4} />
              <button className="bg-[#d4af37] px-6 py-2 rounded text-white font-semibold" type="submit">
                Send
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
