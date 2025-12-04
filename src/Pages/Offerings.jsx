import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import Footer from "../Components/Footer";

const Contact = () => {
  return (
    <div className="flex flex-col items-center min-h-screen">
      {/* Top Banner Image and Overlay */}
      <div className="relative w-full h-72 md:h-[30rem] overflow-hidden flex items-center justify-center">
        <img
          src="/Images/21.jpg"
          alt="Contact Banner"
          className="w-full h-full object-cover"
        />
        {/* Overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "rgba(30, 41, 59, 0.70)",
          }}
        />
        {/* Centered bold heading */}
        <div className="absolute inset-0 flex items-center justify-center">
          <h1 className="text-white text-5xl md:text-7xl font-bold text-center drop-shadow-lg tracking-wide">
            Travel Experience
          </h1>
        </div>
      </div>

      <Footer/>
    </div>
  );
};

export default Contact;
