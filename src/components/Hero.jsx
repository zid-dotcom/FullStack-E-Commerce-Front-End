import React from "react";


const Hero = () => {
  return (
    <div className="flex justify-center px-4 mt-8 ">
      <section className="relative w-full max-w-7xl overflow-hidden rounded-3xl bg-white shadow-xl">
        
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-pink-50" />

        <div className="relative px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <div className="grid items-center gap-14 lg:grid-cols-2">

            {/* LEFT CONTENT */}
            <div>
              <span className="inline-flex items-center gap-2 rounded-full bg-indigo-100 px-5 py-2 text-sm font-semibold text-indigo-600">
                ✨ New Collection 2026
              </span>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl xl:text-6xl">
                Shop Smart, <br />
                <span className="bg-gradient-to-r from-indigo-600 to-pink-500 bg-clip-text text-transparent">
                  Live Better
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-relaxed text-gray-600">
                Discover premium-quality products at unbeatable prices. 
                Enjoy fast delivery, easy returns, and secure payments every time.
              </p>

              {/* CTA BUTTONS */}
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <button className="rounded-xl bg-indigo-600 px-8 py-4 text-white font-semibold shadow-lg transition hover:scale-105 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400">
                  Shop Now
                </button>

                <button className="rounded-xl border border-gray-300 bg-white px-8 py-4 font-semibold text-gray-700 transition hover:border-gray-400 hover:bg-gray-100">
                  Explore Deals
                </button>
              </div>

              {/* TRUST BADGES */}
              <div className="mt-12 grid grid-cols-3 gap-6 text-sm text-gray-600 max-w-md">
                <div className="flex items-center gap-2">
                  🚚 <span>Free Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  🔒 <span>Secure Payments</span>
                </div>
                <div className="flex items-center gap-2">
                  ↩️ <span>Easy Returns</span>
                </div>
              </div>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative flex justify-center">
              <div className="absolute -inset-6 rounded-3xl bg-indigo-200 blur-3xl opacity-50" />
              <img
                src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f"
                alt="Ecommerce products"
                className="relative h-[420px] w-full max-w-md rounded-3xl object-cover shadow-2xl lg:h-[520px]"
              />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
