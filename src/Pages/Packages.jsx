import React from 'react';
import { Link } from 'react-router-dom';

// Dummy data for illustration. Replace or fetch from your backend/API.
const packages = [
  {
    id: 1,
    title: "🌿Sri Lanka Cultural & Nature Discovery - 14-Day",
    image: "/Images/package1.jpg",
  },
  {
    id: 2,
    title: "🌿Sri Lanka Heritage & Wildlife Wonders - 14 Days",
    image: "/Images/package2.jpg",
  },
  {
    id: 3,
    title: "🌿Sri Lanka Grand Tour: Heritage, Hill Country & Yala Safari - 14-Day",
    image: "/Images/package3.jpg",
  },
];

const Packages = () => (
  <div className="p-10">
    <h1 className="text-3xl font-bold text-green-700 mb-8">Packages Page</h1>
    <div className="grid gap-8 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
      {packages.map(pkg => (
        <div key={pkg.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-4 flex flex-col">
          <img src={pkg.image} alt={pkg.title} className="w-full h-58 object-cover rounded-md mb-4"/>
          <h2 className="text-xl font-semibold text-green-800 mb-2">{pkg.title}</h2>
          <Link
            to={`/packages/${pkg.id}`}
            className="mt-auto bg-green-600 hover:bg-green-700 text-white font-semibold py-2 px-4 rounded transition text-center"
          >
            View More
          </Link>
        </div>
      ))}
    </div>
  </div>
);

export default Packages;
