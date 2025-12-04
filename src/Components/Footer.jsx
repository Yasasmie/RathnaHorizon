import React from "react";

const Footer = () => (
  <footer className="w-full bg-neutral-900 py-14">
    <div className="flex flex-col items-center justify-center text-center px-4">
      <h2 className="text-white text-3xl md:text-4xl font-bold mb-4">
        Plan Your Dream Trip
      </h2>
      <p className="text-gray-200 text-lg mb-4 max-w-2xl">
        Contact us today to start designing your personalized adventure in Sri Lanka. Your unforgettable journey awaits!
      </p>
      <a
        href="/adventure"
        className="bg-green-600 text-white px-6 py-2 rounded font-semibold hover:bg-green-700 transition"
      >
        Start Your Adventure
      </a>
    </div>
  </footer>
);

export default Footer;
