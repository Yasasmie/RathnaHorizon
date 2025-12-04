import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';


const packages = [
  {
    id: 1,
    title: "🌿 14-Day Sri Lanka Cultural & Nature Discovery",
    tourCode: "RHT-CN14",
    duration: "14 Days / 13 Nights",
    theme: "Cultural & Nature Tour",
    idealFor: "Cultural travelers, nature lovers, couples, families, and photographers",
    availability: "Year-round",
    startEnd: "Bandaranaike International Airport (CMB)",
    images: [
      "/Images/package1.jpg",
      "/Images/package1.1.jpg", // Example: Sigiriya
      "/Images/package1.2.jpg", // Example: Elephant safari
      "/Images/package1.3.jpg", // Example: Tea plantation
    ],
    description: "An unforgettable journey through Sri Lanka's **6 UNESCO World Heritage Sites**, breathtaking **wildlife safaris**, lush **tea country**, and stunning **coastal beauty**.",
    highlights: [
      "6 UNESCO World Heritage Sites",
      "Elephant safaris in Minneriya and Udawalawe",
      "Scenic train ride through tea country",
      "Whale watching in Mirissa (Nov–Apr)",
      "Rainforest trekking in Sinharaja",
      "Galle Fort and colonial charm",
      "Cultural shows and sacred temples",
    ],
    inclusions: [
      "13 nights’ accommodation in 3-star/4-star hotels",
      "Daily breakfast and 6 lunches",
      "Airport pick-up and drop-off",
      "Private air-conditioned vehicle with English-speaking driver-guide",
      "All entrance fees for listed attractions",
      "Jeep safaris (Minneriya & Udawalawe)",
      "Whale watching boat ride",
      "Train ticket from Ella to Nanu Oya (2nd class reserved)",
      "Cultural dance show in Kandy",
      "Madu River boat safari",
      "Government taxes and service charges",
    ],
    exclusions: [
      "International airfare",
      "Travel insurance",
      "Sri Lanka tourist visa",
      "Dinners not specified",
      "Tips and personal expenses",
      "Optional activities not listed",
      "Camera/video permits at certain attractions",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Colombo – Transfer to Dambulla", activity: "Meet & greet, drive to Dambulla, evening at leisure." },
      { day: 2, title: "Dambulla Cave Temple – Sigiriya Rock Fortress – Habarana", activity: "Visit UNESCO Dambulla Cave Temple & Sigiriya. Optional: Village tour." },
      { day: 3, title: "Ancient Polonnaruwa – Minneriya Jeep Safari – Kandy", activity: "Polonnawa Ancient City & Minneriya Safari (elephants)." },
      { day: 4, title: "Kandy City Tour & Cultural Show", activity: "Temple of the Tooth Relic, Kandy Lake, Bahirawakanda, cultural dance performance." },
      { day: 5, title: "Royal Botanical Gardens – Nuwara Eliya (Little England)", activity: "Peradeniya Gardens, scenic drive via tea plantations, tea factory visit." },
      { day: 6, title: "Horton Plains & Ella Transfer", activity: "Horton Plains hike (World’s End). Transfer to Ella. Optional: Little Adam’s Peak." },
      { day: 7, title: "Ella Exploration & Scenic Train Ride to Nanu Oya", activity: "Nine Arches Bridge. Scenic train ride to Nanu Oya and transfer back to Ella." },
      { day: 8, title: "Udawalawe National Park Safari – Tissamaharama", activity: "Udawalawe Safari (elephants, deer). Visit Elephant Transit Home." },
      { day: 9, title: "Transfer to Mirissa via Tangalle – Leisure by the Beach", activity: "Coastal drive, photo stop (Wewurukannala or Tangalle), relax on Mirissa beach." },
      { day: 10, title: "Whale Watching – Galle Fort Exploration", activity: "Early morning whale watching (Nov–Apr). Explore UNESCO Galle Fort." },
      { day: 11, title: "Madu River Safari – Kosgoda Turtle Hatchery – Bentota", activity: "Madu River boat ride, Kosgoda Turtle Hatchery, Bentota Beach." },
      { day: 12, title: "Sinharaja Rainforest Day Trip", activity: "Full-day guided nature walk in UNESCO Sinharaja Rainforest." },
      { day: 13, title: "Transfer to Colombo – City Tour", activity: "Colombo city tour: Independence Square, Galle Face Green, Gangaramaya Temple. Shopping." },
      { day: 14, title: "Departure", activity: "Transfer to Bandaranaike International Airport (CMB)." },
    ],
  },
  {
    id: 2,
    title: "🏞️ Sri Lanka Heritage & Wildlife Wonders - 14 Days",
    tourCode: "RHT-HW14",
    duration: "14 Days / 13 Nights",
    theme: "Heritage | Wildlife | Scenic Experiences",
    idealFor: "Nature lovers, cultural enthusiasts, couples, small groups from France & Germany",
    availability: "Year-round",
    startEnd: "Bandaranaike International Airport (CMB)",
    images: [
      "/Images/package2.jpg",
      "/Images/package2.2.jpg", 
      "/Images/package2.1.jpg", 
      "/Images/package2.3.jpg", 
    ],
    description: "A comfortable and immersive journey covering Sri Lanka's **Cultural Triangle**, **mountain tea country**, and essential **wildlife safaris**.",
    highlights: [
      "6 UNESCO Sites: Dambulla, Sigiriya, Polonnaruwa, Temple of the Tooth, Galle Fort, Sinharaja",
      "3 safaris (Minneriya, Udawalawe, whale watching)",
      "Scenic train ride and nature hikes",
      "Authentic village experience & local food",
      "Carefully paced with time for wellness, photography, and culture",
    ],
    inclusions: [
      "Airport transfers (Arrival + Departure)",
      "Private air-conditioned vehicle + English-speaking driver-guide",
      "13 nights’ hotel accommodation (3 to 4-star standard)",
      "Daily breakfast + 6 local lunches",
      "Entrance tickets to all mentioned attractions",
      "Jeep safaris (Minneriya, Udawalawe)",
      "Whale watching boat ride",
      "Ella to Nanu Oya scenic train tickets (reserved 2nd class)",
      "Cultural dance show",
      "Bottled water during travel",
      "Government taxes and service charges",
    ],
    exclusions: [
      "International airfare",
      "Sri Lanka visa fees",
      "Travel insurance",
      "Dinners not mentioned",
      "Tips & personal expenses",
      "Optional activities not listed",
      "Alcoholic beverages",
      "Camera permits at some sites",
    ],
    itinerary: [
      { day: 1, title: "Welcome to Sri Lanka – Transfer to Negombo", activity: "Airport pick-up, short transfer to coastal Negombo for rest. Evening walk on the beach." },
      { day: 2, title: "Dambulla Cave Temple – Authentic Village Tour – Habarana", activity: "Visit UNESCO Dambulla Cave Temple. Traditional village tour by cart and boat, cooking demo." },
      { day: 3, title: "Sigiriya Rock Fortress – Free Time for Pool or Nature Walk", activity: "Morning climb of Sigiriya Rock Fortress. Visit herbal garden, free time at eco-lodge." },
      { day: 4, title: "Polonnaruwa Ancient City – Safari at Minneriya", activity: "Guided cycling/tuk-tuk tour of Polonnaruwa ruins. Afternoon Minneriya National Park safari." },
      { day: 5, title: "Spice Garden – Scenic Drive to Kandy – Cultural Show", activity: "Visit a spice garden. Reach Kandy, enjoy a Kandyan dance performance in the evening." },
      { day: 6, title: "Temple of the Tooth – Botanical Garden – Walk by Kandy Lake", activity: "Visit Temple of the Sacred Tooth Relic. Explore Peradeniya Royal Botanical Gardens. Lakeside walk." },
      { day: 7, title: "Scenic Drive to Nuwara Eliya – Tea Factory Experience", activity: "Drive through tea estates/waterfalls. Visit a tea plantation and factory. Walk around Gregory Lake." },
      { day: 8, title: "Horton Plains Hike – Scenic Train to Ella", activity: "Early start for Horton Plains hike to World’s End. Scenic train ride Nanu Oya to Ella." },
      { day: 9, title: "Ella Sightseeing – Relaxing Afternoon", activity: "Climb Little Adam’s Peak and visit Nine Arches Bridge. Afternoon relaxing at mountain cafés." },
      { day: 10, title: "Udawalawe Safari – Eco Stay at Tissamaharama", activity: "Drive to Udawalawe National Park. Afternoon elephant safari. Stay in nature-themed lodge." },
      { day: 11, title: "Drive to Mirissa – Beachfront Hotel & Leisure Time", activity: "Scenic drive to Mirissa on the south coast. Check-in at your beachfront hotel, sunset swim." },
      { day: 12, title: "Whale Watching Cruise – Transfer to Galle Fort", activity: "Early morning whale watching cruise (seasonal). Drive to and explore UNESCO Galle Fort." },
      { day: 13, title: "Madu River Safari – Kosgoda Turtle Hatchery – Colombo", activity: "Boat safari through Madu River mangroves. Visit Kosgoda Turtle Conservation. Transfer to Colombo." },
      { day: 14, title: "Colombo City Tour – Departure", activity: "Half-day Colombo city tour: Galle Face Green, Independence Square. Transfer to airport for departure." },
    ],
  },
  {
    id: 3,
    title: "🐘 14-Day Sri Lanka Grand Tour: Heritage, Hill Country & Yala Safari",
    tourCode: "RHT-CHY14",
    duration: "14 Days / 13 Nights",
    theme: "Cultural Heritage & Nature Safari",
    idealFor: "Target Market: France & Germany, Cultural exploration and nature discovery",
    availability: "Year-round",
    startEnd: "Bandaranaike International Airport (CMB)",
    images: [
      "/Images/package3.jpg", 
      "/Images/package3.1.jpg", 
      "/Images/package3.2.jpg", 
      "/Images/package3.3.jpg", 
    ],
    description: "An immersive 14-day tour focusing on Sri Lanka's **rich history**, **lush tea plantations**, and the thrill of a **Yala National Park safari**.",
    highlights: [
      "Explore 6 UNESCO World Heritage Sites",
      "Wildlife safaris in Minneriya & Yala (best chance to spot Leopard)",
      "Iconic scenic train ride from Nanu Oya to Ella",
      "Authentic Hiriwadunna village experience with traditional lunch",
      "Tea estate tour and Ayurveda spa treatment",
      "Seasonal whale watching & exploration of Galle Fort",
      "Kandyan Cultural Show",
    ],
    inclusions: [
      "Airport pick-up & drop-off",
      "Private air-conditioned transport with English-speaking chauffeur-guide",
      "13 nights’ accommodation (3–4 star standard)",
      "Daily breakfast & 6 local lunches",
      "Entrance tickets to all listed attractions",
      "Safaris (Minneriya, Yala) + whale watching boat ride",
      "Hiriwadunna village tour with traditional lunch",
      "Scenic train ride (Nanu Oya to Ella) with reserved seats",
      "Cultural show in Kandy",
      "Bottled water during travel",
      "All taxes and service charges",
    ],
    exclusions: [
      "International flights",
      "Sri Lanka ETA visa",
      "Travel insurance",
      "Meals not specified (dinners & some lunches)",
      "Tips and personal expenses",
      "Optional excursions not mentioned",
      "Camera/video permits at certain attractions",
    ],
    itinerary: [
      { day: 1, title: "Arrival in Sri Lanka – Transfer to Habarana", activity: "Warm welcome at Bandaranaike International Airport. Drive to Habarana, check-in and unwind." },
      { day: 2, title: "Anuradhapura Ancient City – Minneriya Sunset Safari", activity: "Morning visit to UNESCO Anuradhapura. Afternoon sunset safari in Minneriya National Park for elephants." },
      { day: 3, title: "Sigiriya Rock – Hiriwadunna Village Tour – Ayurvedic Spa", activity: "Early climb of Sigiriya Rock Fortress. Hiriwadunna village tour with traditional lunch and evening spa session." },
      { day: 4, title: "Dambulla – Matale – Kandy", activity: "Visit Dambulla Cave Temple. Explore Matale Spice Garden and Batik Factory. Drive to Kandy." },
      { day: 5, title: "Pinnawala – Peradeniya Gardens – Cultural Show", activity: "Morning visit to Pinnawala Elephant Orphanage. Explore Peradeniya Royal Botanical Gardens. Evening Kandyan Cultural Show." },
      { day: 6, title: "Kandy City Tour – Temple of the Tooth – Kandy Lake Walk", activity: "Visit Gem Museum and wood carving workshop. Explore the Temple of the Sacred Tooth Relic. Lakeside walk." },
      { day: 7, title: "Ramboda Falls – Tea Plantations – Nuwara Eliya Highlights", activity: "Stop at Ramboda Falls. Visit a tea plantation & factory. Explore 'Little England' highlights." },
      { day: 8, title: "Scenic Train Ride to Ella – Nine Arch Bridge", activity: "Board the world-famous train from Nanu Oya to Ella. Walk to Nine Arch Bridge." },
      { day: 9, title: "Little Adam’s Peak – Ravana Falls – Relax in Ella", activity: "Climb Little Adam’s Peak. Visit Ravana Falls. Afternoon leisure in Ella." },
      { day: 10, title: "Transfer to Yala – Evening Safari", activity: "Scenic drive to Yala National Park. Evening 4x4 jeep safari for leopard spotting." },
      { day: 11, title: "Yala to Mirissa – Water Sports & Relaxation", activity: "Morning transfer to Mirissa Beach. Free time for water sports or relaxation." },
      { day: 12, title: "Whale Watching – Transfer to Galle Fort", activity: "Early morning whale watching cruise (seasonal). Explore UNESCO Galle Fort and ramparts." },
      { day: 13, title: "Madu River Safari – Kosgoda Turtle Hatchery – Colombo", activity: "Boat safari through Madu River mangroves. Visit Kosgoda Turtle Conservation Project. Transfer to Colombo." },
      { day: 14, title: "Colombo City Tour – Departure", activity: "Half-day Colombo city tour and final souvenir shopping. Airport drop-off." },
    ],
  },
];


const PackageDetail = () => {
  const { id } = useParams();
  const pkg = packages.find(p => p.id === parseInt(id));
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (pkg && pkg.images && pkg.images.length > 1) {
      const interval = setInterval(() => {
        setCurrentImageIndex((prevIndex) => (prevIndex + 1) % pkg.images.length);
      }, 3000);
      return () => clearInterval(interval);
    }
  }, [pkg]);

  const sendWhatsApp = (e) => {
    e.preventDefault();
    const form = e.target;

    // Get form values
    const name = form.name.value;
    const country = form.country.value;
    const email = form.email.value;
    const contact_number = form.contact_number.value;
    const whatsapp_number = form.whatsapp_number.value;
    const landing_date = form.landing_date.value;
    const number_of_adults = form.number_of_adults.value;
    const number_of_children_under_12 = form.number_of_children_under_12.value;
    const number_of_children_under_5 = form.number_of_children_under_5.value;
    const remarks = form.remarks.value;
    const packageTitle = pkg.title;

    // Message body
    const message = 
`New booking enquiry:
Package: ${packageTitle}
Name: ${name}
Country: ${country}
Email: ${email}
Contact Number: ${contact_number}
WhatsApp Number: ${whatsapp_number}
Landing Date: ${landing_date}
Adults: ${number_of_adults}
Children under 12: ${number_of_children_under_12}
Children under 5: ${number_of_children_under_5}
Remarks: ${remarks}`;

    // WhatsApp Click to Chat API (Sri Lanka country code: 94)
    const phone = '94713598801'; // No leading 0, use country code
    const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;

    window.open(url, "_blank"); // Open WhatsApp chat in new window/tab
    form.reset();
  };

  if (!pkg) return <div className="p-10 text-center text-xl animate-fade-in">Package Not Found</div>;

  const SectionHeader = ({ icon, title }) => (
    <h2 className="text-3xl font-bold border-b-4 border-green-500 pb-2 mb-6 flex items-center mt-8 animate-slide-in-bottom">
      <span className="text-green-600 mr-3">{icon}</span>
      {title}
    </h2>
  );

  return (
    <div className="p-4 sm:p-10 max-w-4xl mx-auto bg-green-50 font-sans">
      <div className="bg-white shadow-xl rounded-lg overflow-hidden p-6 sm:p-8 transform transition duration-500 hover:scale-[1.01]">
        <div className="relative w-full h-90 rounded-md mb-6 shadow-md overflow-hidden animate-fade-in-up">
          {pkg.images && pkg.images.length > 0 ? (
            pkg.images.map((image, index) => (
              <img
                key={index}
                src={image}
                alt={`${pkg.title} - ${index + 1}`}
                className={`absolute inset-0 w-full h-full object-cover 
                  transition-opacity duration-1000 ease-in-out
                  ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
              />
            ))
          ) : (
            <img src="/Images/default-placeholder.jpg" alt="No image available" className="w-full h-full object-cover" />
          )}
          {pkg.images && pkg.images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex space-x-2">
              {pkg.images.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentImageIndex(index)}
                  className={`h-2 w-2 rounded-full transition-all duration-300
                    ${index === currentImageIndex ? 'bg-green-600 w-4' : 'bg-gray-300'}`}
                  aria-label={`Go to slide ${index + 1}`}
                ></button>
              ))}
            </div>
          )}
        </div>

        <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-800 mb-2 animate-fade-in-down">{pkg.title}</h1>
        <p className="text-gray-600 text-lg mb-8 italic border-l-4 border-green-500 pl-4 animate-fade-in delay-200">{pkg.description}</p>

        {(pkg.id === 1 || pkg.id === 2 || pkg.id === 3) && (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm mb-8 p-4 bg-green-50 rounded-lg border border-green-200 animate-slide-in-right">
              <div className="flex flex-col">
                <span className="font-bold text-green-700">Code</span>
                <span className="text-gray-600">{pkg.tourCode}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-green-700">Duration</span>
                <span className="text-gray-600">{pkg.duration}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-green-700">Theme</span>
                <span className="text-gray-600">{pkg.theme}</span>
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-green-700">Availability</span>
                <span className="text-gray-600">{pkg.availability}</span>
              </div>
            </div>

            <SectionHeader icon="🌟" title="Travel Highlights" />
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-3 mb-8 list-none animate-fade-in-up delay-300">
              {pkg.highlights.map((highlight, index) => (
                <li key={index} className="flex items-start text-gray-700 hover:text-green-700 transition duration-300">
                  <span className="text-green-500 mr-2 mt-1 transform hover:scale-110 transition duration-300">✓</span>
                  {highlight}
                </li>
              ))}
            </ul>

            <SectionHeader icon="🗺️" title="14-Day Itinerary" />
            <ol className="space-y-4 mb-8">
              {pkg.itinerary.map((item) => (
                <li key={item.day} className="border-l-4 border-green-500 pl-4 py-2 bg-gray-50 hover:bg-gray-100 rounded-r-md transition duration-300 transform hover:translate-x-1 animate-fade-in-right">
                  <p className="text-lg font-bold text-gray-800">Day {item.day}: {item.title}</p>
                  <p className="text-gray-600 text-sm">{item.activity}</p>
                </li>
              ))}
            </ol>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <SectionHeader icon="✅" title="Inclusions" />
                <ul className="space-y-2 list-disc list-inside text-gray-700 animate-fade-in-up delay-400">
                  {pkg.inclusions.map((item, index) => (
                    <li key={index} className="text-sm hover:text-green-600 transition duration-300">{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <SectionHeader icon="❌" title="Exclusions" />
                <ul className="space-y-2 list-disc list-inside text-gray-700 animate-fade-in-up delay-500">
                  {pkg.exclusions.map((item, index) => (
                    <li key={index} className="text-sm hover:text-red-600 transition duration-300">{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </>
        )}

        <SectionHeader icon="📧" title="Book This Package" />
        <form 
          className="bg-white p-6 rounded-xl shadow-2xl flex flex-col space-y-5 border border-green-100 animate-zoom-in" 
          onSubmit={sendWhatsApp}
        >
          <input type="hidden" name="package" value={pkg.title} />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" name="name" placeholder="Full Name" required className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-150 shadow-sm" />
            <input type="text" name="country" placeholder="Country" required className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-150 shadow-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="email" name="email" placeholder="Email Address" required className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-150 shadow-sm" />
            <input type="tel" name="contact_number" placeholder="Contact Number (e.g., +XX XXXXXXXXX)" required className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-150 shadow-sm" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="tel" name="whatsapp_number" placeholder="WhatsApp Number (Optional)" className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-150 shadow-sm" />
            <div className="flex flex-col">
              <label htmlFor="landing_date" className="text-xs font-semibold text-gray-600 mb-1">Landing Date to Sri Lanka</label>
              <input type="date" id="landing_date" name="landing_date" required className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-150 shadow-sm text-gray-700" />
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4 p-3 bg-green-50 rounded-lg border border-green-200">
            <div className="flex flex-col">
              <label htmlFor="adults" className="text-xs font-semibold text-gray-700 mb-1">Adults (12+)</label>
              <input type="number" id="adults" name="number_of_adults" defaultValue={2} min={1} required className="border border-gray-300 p-3 rounded-lg text-center focus:ring-2 focus:ring-green-500" />
            </div>
            <div className="flex flex-col">
              <label htmlFor="children12" className="text-xs font-semibold text-gray-700 mb-1">Children (Under 12)</label>
              <input type="number" id="children12" name="number_of_children_under_12" defaultValue={0} min={0} className="border border-gray-300 p-3 rounded-lg text-center focus:ring-2 focus:ring-green-500" />
            </div>
            <div className="flex flex-col">
              <label htmlFor="children5" className="text-xs font-semibold text-gray-700 mb-1">Children (Under 5)</label>
              <input type="number" id="children5" name="number_of_children_under_5" defaultValue={0} min={0} className="border border-gray-300 p-3 rounded-lg text-center focus:ring-2 focus:ring-green-500" />
            </div>
          </div>

          <textarea name="remarks" placeholder="Remarks / Special Requests (e.g., specific accommodations, dietary needs, preferred activities)" rows={4} className="border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition duration-150 shadow-sm"></textarea>
           
          <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-4 rounded-full transition duration-300 ease-in-out shadow-lg hover:shadow-xl transform hover:scale-[1.02] mt-2 tracking-wide">
            ✉️ Send Booking to WhatsApp
          </button>
        </form>
      </div>
    </div>
  );
};

export default PackageDetail;