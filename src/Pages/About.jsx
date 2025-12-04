import React from "react";
import Footer from "../Components/Footer";

const About = () => {
  return (
    <div>
      {/* Banner Section */}
      <div
        className="relative w-full h-74 md:h-102 bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage: "url('/Images/abt-bnner.jpg')",
        }}
      >
        {/* Transparent dark overlay */}
        <div
          className="absolute inset-0"
          style={{
            background: "rgba(30, 41, 59, 0.45)", // dark blue 45% opacity
            pointerEvents: "none", // allows text interaction if needed
            zIndex: 1,
          }}
        />
        <h1
          className="relative z-10 text-green-100 text-6xl md:text-8xl font-bold text-center drop-shadow-lg"
        >
          Discover Us
        </h1>
      </div>


      <div className="max-w-6xl mx-auto px-6 py-14">
        <h2 className="text-center text-3xl md:text-4xl font-bold mb-12 text-green-900">
          Rathna Horizon Tours: Our Journey
        </h2>
        <div className="flex flex-col md:flex-row items-start gap-10">
          {/* Left Column - Image */}
          <div className="flex-shrink-0 w-full md:w-1/2 flex justify-center">
            <img
              src="/Images/About.jpg" // use your desired image path
              alt="Hot air balloon adventure Sri Lanka"
              className="rounded-lg shadow-md w-full max-w-md h-90 object-cover"
            />
          </div>
          {/* Right Column - Description */}
          <div className="w-full md:w-1/2 flex items-center">
            <div>
              <p className="text-lg md:text-xl mb-4 font-semibold text-gray-800">
                Rathna Horizon Tours Pvt Ltd is a leading travel operator based in Waldeniya, Kegalle, offering customized packages that showcase the beauty and diversity of Sri Lanka. Our innovative approaches blend tradition and modernity, ensuring memorable journeys.
              </p>
              <p className="text-gray-700 text-base">
                Founded in 2015, Rathna Horizon Tours was born from a passion for sharing the authentic beauty of Sri Lanka with the world. Our eco-conscious approach to tourism reflects our commitment to preserving the vibrant culture and natural landscapes.              
              </p> <br></br>
              <p className="text-gray-700 text-base">
                We have successfully catered to a diverse clientele, including families, solo travelers, corporate groups, and eco-conscious tourists, all seeking unique and transformative experiences in Sri Lanka.
              </p>
            </div>
          </div>
        </div>
      </div>

{/* Core Values Section */}
<div className="w-full py-16 px-6">
  <h2 className="text-center text-3xl md:text-4xl font-bold mb-6 text-slate-900" style={{ fontFamily: 'Cursive, Arial, sans-serif' }}>
    Our Core Values
  </h2>
  <p className="text-center text-lg text-slate-700 mb-14 max-w-3xl mx-auto">
    At Rathna Horizon Tours, we are guided by principles that emphasize quality, sustainability, and cultural respect in every aspect of our service.
  </p>
  <div className="grid grid-cols-1 md:grid-cols-3 gap-12 items-start max-w-6xl mx-auto text-slate-800">
    {/* Integrity */}
    <div className="flex flex-col items-center text-center">
      <img
        src="/Images/15.jpg" // put your image path, e.g. "/Images/image1.jpg"
        alt="Integrity"
        className="mb-6 w-52 h-52 object-cover rounded-lg shadow"
      />
      <h3 className="text-xl font-bold mb-3 text-slate-900">Integrity</h3>
      <p className="text-base">
        We uphold the highest standards of honesty and transparency in our operations, ensuring trust and reliability for our clients.
      </p>
    </div>
    {/* Sustainability */}
    <div className="flex flex-col items-center text-center">
      <img
        src="/Images/1.jpg" // put your image path, e.g. "/Images/image2.jpg"
        alt="Sustainability"
        className="mb-6 w-52 h-52 object-cover rounded-lg shadow"
      />
      <h3 className="text-xl font-bold mb-3 text-slate-900">Sustainability</h3>
      <p className="text-base">
        Our commitment to eco-conscious practices ensures that our tours benefit the environment, communities, and preserve Sri Lanka’s natural and cultural heritage.
      </p>
    </div>
    {/* Innovation */}
    <div className="flex flex-col items-center text-center">
      <img
        src="/Images/2.jpg" // put your image path, e.g. "/Images/image3.jpg"
        alt="Innovation"
        className="mb-6 w-52 h-52 object-cover rounded-lg shadow"
      />
      <h3 className="text-xl font-bold mb-3 text-slate-900">Innovation</h3>
      <p className="text-base">
        We strive to continuously improve and adapt, using cutting-edge technology to create personalized and seamless travel experiences for every guest.
      </p>
    </div>
  </div>
</div>



      <Footer/>
    </div>
  );
};

export default About;
