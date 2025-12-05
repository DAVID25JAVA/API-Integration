import React from "react";

function page() {
  return (
    <div className="max-w-5xl mx-auto my-20">
      <div className="min-h-screen bg-gray-50">
        {/* HERO SECTION */}
        <section className="w-full bg-linear-to-r from-black to-gray-800 text-white py-20">
          <div className="max-w-6xl mx-auto px-6 text-center">
            <h1 className="text-4xl md:text-5xl font-bold">About Us</h1>
            <p className="mt-4 text-lg md:text-xl text-gray-300">
              Empowering businesses with innovation, quality, and trust.
            </p>
          </div>
        </section>

        {/* COMPANY DESCRIPTION */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <img
              src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
              className="rounded-xl shadow-lg"
              alt="About Image"
            />
            <div>
              <h2 className="text-3xl font-bold mb-4 text-gray-700">Who We Are</h2>
              <p className="text-gray-600 leading-relaxed">
                We are a passionate team dedicated to delivering world-class
                digital products. Our focus is on innovation, clean design, and
                building powerful user experiences.
                <br />
                <br />
                Over the years, we’ve helped companies transform their ideas
                into scalable, high-impact solutions—whether it’s web apps,
                mobile apps, or full-stack systems.
              </p>
            </div>
          </div>
        </section>

        {/* MISSION + VISION */}
        <section className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12">
            <div className="bg-gray-100 p-8 rounded-xl shadow-sm">
              <h3 className="text-2xl font-bold mb-3 text-gray-700">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To create reliable, scalable, and user-friendly digital
                solutions that help businesses grow and empower users globally.
              </p>
            </div>

            <div className="bg-gray-100 p-8 rounded-xl shadow-sm">
              <h3 className="text-2xl font-bold mb-3 text-gray-700">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To become a global leader in technology innovation by delivering
                modern, cutting-edge products that make life easier.
              </p>
            </div>
          </div>
        </section>

        {/* VALUES SECTION */}
        <section className="max-w-6xl mx-auto px-6 py-16">
          <h2 className="text-3xl font-bold text-center mb-12 text-gray-700">
            Our Core Values
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">✨ Innovation</h3>
              <p className="text-gray-600">
                We bring creativity and modern technology together to build
                meaningful digital products.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">🤝 Commitment</h3>
              <p className="text-gray-600">
                We believe in delivering quality work with a customer-first
                approach and long-term reliability.
              </p>
            </div>

            <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition">
              <h3 className="text-xl font-semibold mb-2 text-gray-700">💡 Excellence</h3>
              <p className="text-gray-600">
                We focus on perfection—clean design, strong performance, and
                flawless user experience.
              </p>
            </div>
          </div>
        </section>

        {/* TEAM SECTION */}
        <section className="bg-white py-16">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-center mb-12 text-gray-700">
              Meet Our Team
            </h2>

            <div className="grid md:grid-cols-3 gap-10">
              {/* Team Member 1 */}
              <div className="text-center bg-gray-50 p-6 rounded-xl shadow hover:shadow-xl">
                <img
                  src="https://randomuser.me/api/portraits/men/32.jpg"
                  alt="Team member"
                  className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-700">David Pal</h3>
                <p className="text-gray-500">Frontend / Full Stack Developer</p>
              </div>

              {/* Team Member 2 */}
              <div className="text-center bg-gray-50 p-6 rounded-xl shadow hover:shadow-xl">
                <img
                  src="https://randomuser.me/api/portraits/women/44.jpg"
                  alt="Team member"
                  className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-700">Sarah Williams</h3>
                <p className="text-gray-500">UI/UX Designer</p>
              </div>

              {/* Team Member 3 */}
              <div className="text-center bg-gray-50 p-6 rounded-xl shadow hover:shadow-xl">
                <img
                  src="https://randomuser.me/api/portraits/men/65.jpg"
                  alt="Team member"
                  className="w-28 h-28 mx-auto rounded-full mb-4 object-cover"
                />
                <h3 className="text-xl font-semibold text-gray-700">John Adams</h3>
                <p className="text-gray-500">Project Manager</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default page;
