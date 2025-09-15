import React from "react";

function About() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <div className="max-w-3xl bg-white shadow-lg rounded-2xl p-8">
        {/* Heading */}
        <h1 className="text-4xl font-bold text-blue-600 mb-4 text-center">
          About Us
        </h1>

        {/* Paragraph */}
        <p className="text-gray-700 text-lg leading-relaxed mb-6 text-center">
          Welcome to our website! We are passionate about building clean,
          modern, and user-friendly web applications using Next.js and Tailwind
          CSS. Our mission is to deliver high-quality projects while always
          focusing on great design and functionality.
        </p>

        {/* Extra Info */}
        <div className="grid md:grid-cols-2 gap-6 mt-6">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h2 className="text-xl font-semibold text-blue-600 mb-2">
              Our Mission
            </h2>
            <p className="text-gray-600">
              To create modern web solutions that are simple, scalable, and
              impactful for everyone.
            </p>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h2 className="text-xl font-semibold text-blue-600 mb-2">
              Our Values
            </h2>
            <p className="text-gray-600">
              We believe in clean code, creative design, and user-first
              experiences that make technology easy for everyone.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;
  