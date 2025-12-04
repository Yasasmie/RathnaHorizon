import React, { useEffect, useState, useRef } from "react";
import { motion } from "framer-motion";
import Footer from "../Components/Footer";

const slideshowImages = [
  "/Images/11.jpg",
  "/Images/8.jpg",
  "/Images/2.jpg",
  "/Images/4.jpg",
];

const FADE_DURATION = 3000;  // ms for fade transition
const SLIDE_DURATION = 6000; // ms each slide is shown

const LandingPage = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fade, setFade] = useState(true);
  const timeoutRef = useRef();
  const intervalRef = useRef();

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setFade(false);
      timeoutRef.current = setTimeout(() => {
        setCurrentIndex(idx => (idx + 1) % slideshowImages.length);
        setFade(true);
      }, FADE_DURATION);
    }, SLIDE_DURATION);

    return () => {
      clearInterval(intervalRef.current);
      clearTimeout(timeoutRef.current);
    };
  }, []);

  const offerings = [
    {
      title: "Cultural Tours",
      img: "/Images/culturalTours.jpg",
      desc: "Immerse yourself in Sri Lanka’s rich history by visiting UNESCO World Heritage sites, ancient ruins, and picturesque landmarks. Experience the island’s captivating cultural heritage.",
    },
    {
      title: "Adventure Escapes",
      img: "/Images/adventureTours.jpg",
      desc: "Join our thrilling adventure tours featuring wildlife safaris, hiking, white-water rafting, and marine activities. Unleash your adventurous spirit in nature's lap.",
    },
    {
      title: "Wellness Retreats",
      img: "/Images/wellnessRetreats.jpg",
      desc: "Recharge your body and mind with our exclusive Ayurveda retreats and eco-friendly travel options, designed to promote relaxation and rejuvenation in nature.",
    },
  ];

    const whyChooseSection = [
    {
      title: "Personalized Journeys",
      desc: "Each tour we design is tailored specifically to match your individual preferences, ensuring that every moment spent is unique and memorable.",
      img: "/Images/personalized.jpg", 
      reverse: false
    },
    {
      title: "Eco-Conscious Travel",
      desc: "Our community-based approach prioritizes sustainability, allowing you to contribute positively to local communities while enjoying true cultural immersion.",
      img: "/Images/eco.jpg",
      reverse: true
    }
  ];

  return (
    <div className="relative min-h-screen flex flex-col ">
      <div className="relative flex-1 w-full min-h-[95vh] flex items-center justify-center overflow-hidden">

        {/* Top Cloud Overlay */}
        <img
          src="/Images/cloud-top.png"
          alt="cloud top"
          className="absolute top-0 left-0 w-full z-30 pointer-events-none select-none"
          draggable={false}
          style={{height:"620px",objectFit:"cover"}}
        />
        {/* Bottom Cloud Overlay */}
        <img
          src="/Images/cloud-bottom.png"
          alt="cloud bottom"
          className="absolute bottom-0 left-0 w-full z-30 pointer-events-none select-none"
          draggable={false}
          style={{height:"700px",objectFit:"cover"}}
        />

        {/* Overlay Image on Left (for highlight, e.g. elephant parade image) */}
        <img
          src="/Images/leftimg.png"
          alt="Left overlay"
          className="absolute left-30 bottom-30 z-40 pointer-events-none select-none"
          draggable={false}
          style={{
            width: "38vw",
            maxWidth: "500px",
            minWidth: "300px",
            height: "auto",
            maxHeight: "95vh",
            objectFit: "contain",
          }}
        />

        {/* Slide Image */}
        <div
          className="absolute inset-0 w-full h-full"
          style={{
             transition: `opacity ${FADE_DURATION}ms cubic-bezier(.4,0,.2,1)`,
             opacity: fade ? 1 : 0,
             zIndex: 10,
             }}
        >
          <img
            src={slideshowImages[currentIndex]}
            alt={`slide${currentIndex}`}
            className="w-full h-screen object-cover object-center kenburns"
            style={{filter: "brightness(0.85)", width: "100%", height: "100%"}}
          />
          {/* Ken Burns Effect Animation */}
          <style>
            {`
              .kenburns {
                animation: kenburnsZoom 12s linear infinite;
              }
              @keyframes kenburnsZoom {
                0%   { transform: scale(1) translateY(0px);}
                50%  { transform: scale(1.07) translateY(-22px);}
                100% { transform: scale(1) translateY(0px);}
              }
            `}
          </style>
        </div>

        {/* Centered Title Overlay */}
        <div className="absolute w-full z-50 top-1/2 left-1/2 flex flex-col items-center justify-center"
             style={{ transform: 'translate(-40%, -60%)' }}>
          <h1 className="text-white text-6xl md:text-8xl text-center font-black drop-shadow-lg">
            Explo<br/> <span className="font-extrabold">SriLanka's Wonders</span>
          </h1>
        </div>

        {/* Dark transparent layer behind overlays for readability */}
        <div className="absolute inset-0  bg-opacity-50 z-20 pointer-events-none" />
      </div>

      <section className="w-full  py-20 px-4" id="offerings">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 text-center mb-4" style={{ fontFamily: 'Cursive, Arial, sans-serif' }}>
            Explore Our Unique Offerings
          </h2>
          <p className="text-lg md:text-xl text-gray-700 text-center mb-12 max-w-2xl">
            Discover the diverse travel opportunities Rathna Horizon Tours offers to create unforgettable memories in Sri Lanka.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full">
            {offerings.map((offering, idx) => (
              <motion.div
                key={offering.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: idx * 0.3 }}
                className="bg-white shadow-lg rounded-lg overflow-hidden flex flex-col items-center"
              >
                <img
                  src={offering.img}
                  alt={offering.title}
                  className="w-full h-100 object-cover object-center"
                />
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <h3 className="text-2xl font-semibold text-gray-800 mb-3">{offering.title}</h3>
                  <p className="text-gray-600 text-base">{offering.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>


<section className="w-full py-24 px-4" id="why-choose">
  <div className="max-w-7xl mx-auto">
    <h2 className="text-4xl md:text-5xl font-bold text-center text-gray-900 mb-6" style={{ fontFamily: 'Cursive, Arial, sans-serif' }}>
      Why Choose Rathna Horizon Tours for Your Journey?
    </h2>
    <p className="text-center text-lg text-gray-700 mb-14 max-w-3xl mx-auto">
      We offer personalized itineraries, exceptional customer service, and a commitment to preserving Sri Lanka's natural beauty through sustainable travel practices.
    </p>
    <div className="flex flex-col gap-16">
      {whyChooseSection.map((feature, idx) => (
        <motion.div
          key={feature.title}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.7, delay: idx * 0.4 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center"
        >
          <div className={feature.reverse ? "md:order-2 w-full flex justify-center" : "md:order-1 w-full flex justify-center"}>
            <img
              src={feature.img}
              alt={feature.title}
              className="w-full max-w-md rounded-lg object-cover shadow-lg"
              style={{ minHeight: "300px", maxHeight: "380px" }}
            />
          </div>
          <div className={feature.reverse ? "md:order-1" : "md:order-2"}>
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">{feature.title}</h3>
            <p className="text-gray-700 text-base mb-6">{feature.desc}</p>
            <motion.button
              whileHover={{ scale: 1.07, backgroundColor: "#0c6422ff" }}
              className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg shadow hover:bg-green-700 transition-colors"
            >
              Learn More
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>

      <Footer/>

    </div>
  );
};

export default LandingPage;
