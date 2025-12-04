import React, { useRef } from "react";
import emailjs from '@emailjs/browser';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import Footer from "../Components/Footer";

const Contact = () => {
  const form = useRef();

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm('service_v3walzj', 'template_0xogn0q', form.current, 'xMUis057H5FShr80e')
      .then((result) => {
        alert('Message sent successfully!');
        form.current.reset();
      }, (error) => {
        alert('Failed to send the message, please try again.');
        console.log(error.text);
      });
  };

  return (
    <div className="flex flex-col items-center min-h-screen">
      {/* Top Banner Image and Overlay */}
      <div className="relative w-full h-72 md:h-[30rem] overflow-hidden flex items-center justify-center">
        <img
          src="/Images/20.jpg"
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
            Get in Touch
          </h1>
        </div>
      </div>

      {/* Contact Section and Form */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-12 p-6">
        {/* Left Contact Details */}
        <div className="flex flex-col justify-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            We&apos;d Love to Hear from You
          </h2>
          <hr className="w-3/4 border-t-2 border-gray-200 mb-6" />
          <div className="mb-4">
            <p className="text-lg font-semibold text-gray-800 mb-1">Address</p>
            <p className="text-gray-700 text-base">J60 Waldeniya, Kegalle, Sri Lanka</p>
          </div>
          <div className="mb-4">
            <p className="text-lg font-semibold text-gray-800 mb-1">Phone</p>
            <p className="text-gray-700 text-base">0094713598801</p>
          </div>
          <div className="mb-4">
            <p className="text-lg font-semibold text-gray-800 mb-1">Email</p>
            <p className="text-gray-700 text-base">info@rathnahorizontours.com</p>
          </div>
          <div className="flex space-x-5 mt-6">
            <a href="#" className="text-gray-700 hover:text-blue-600 text-2xl"><FaFacebookF /></a>
            <a href="#" className="text-gray-700 hover:text-pink-500 text-2xl"><FaInstagram /></a>
            <a href="#" className="text-gray-700 hover:text-blue-400 text-2xl"><FaTwitter /></a>
            <a href="#" className="text-gray-700 hover:text-blue-700 text-2xl"><FaLinkedinIn /></a>
            <a href="#" className="text-gray-700 hover:text-red-600 text-2xl"><FaYoutube /></a>
          </div>
        </div>

        {/* Right Contact Form */}
        <form ref={form} onSubmit={sendEmail} className="bg-white rounded-lg shadow p-8 flex flex-col space-y-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-1">First Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                name="first_name"
                className="w-full py-2 px-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
            <div className="flex-1">
              <label className="block text-gray-700 font-medium mb-1">Last Name <span className="text-red-500">*</span></label>
              <input
                type="text"
                name="last_name"
                className="w-full py-2 px-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Email <span className="text-red-500">*</span></label>
            <input
              type="email"
              name="user_email"
              className="w-full py-2 px-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              required
            />
          </div>
          <div>
            <label className="block text-gray-700 font-medium mb-1">Message <span className="text-red-500">*</span></label>
            <textarea
              name="message"
              className="w-full py-2 px-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
              rows="5"
              required
            ></textarea>
          </div>
          <button
            type="submit"
            className="w-28 bg-green-600 text-white py-2 mt-2 rounded hover:bg-green-700 transition"
          >
            Submit
          </button>
        </form>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
