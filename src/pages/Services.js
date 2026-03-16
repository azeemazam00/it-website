import React from 'react';
import backgroundImage from '../assets/6.png'; // Adjust the path to your background image
import image1 from '../assets/1.png'; // Adjust the paths to your images
import image2 from '../assets/2.png';
import image3 from '../assets/3.png';
import image4 from '../assets/4.png';
import image5 from '../assets/5.png';
import image6 from '../assets/6.png';
import image7 from '../assets/1.png';
import image8 from '../assets/5.png';
import image9 from '../assets/2.png';

const Services = () => {
  return (
    <div>
      {/* Background Image Section */}
      <div
        className="relative w-full h-64 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }} // Apply background image
      >
        <div className="absolute inset-0 bg-black bg-opacity-50 flex flex-col justify-center items-center">
          <h2 className="text-white text-4xl font-bold mb-4">OUR SERVICES</h2>
          <div className="space-x-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 transition duration-300">
              BOOK A DEMO
            </button>
            <button className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-500 transition duration-300">
              REQUEST A QUOTE
            </button>
          </div>
        </div>
      </div>

      {/* Our Offering Section */}
      <div className="text-center my-8">
        <h2 className="text-3xl font-bold mb-6">Our Offering</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {/* Each image with label */}
          {[image1, image2, image3, image4, image5, image6, image7, image8, image9].map((image, index) => (
            <div key={index} className="relative">
              <img 
                src={image} 
                alt={`Service ${index + 1}`} 
                className="w-full h-auto object-cover rounded-lg"
              />
              <div className="absolute inset-0 flex flex-col justify-center items-center bg-black bg-opacity-50 rounded-lg">
                <h3 className="text-white text-lg font-bold mb-2">Business Planning</h3>
                <h3 className="text-white text-lg font-bold mb-2">UI/UX Design</h3>
                <h3 className="text-white text-lg font-bold mb-2">Web Development</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* New Section Below Our Offering with Background */}
      <section className="bg-gray-200 py-12">
        <div className="text-center my-8 px-4">
          <h2 className="text-3xl font-bold mb-4">THAT LOT</h2>
          <p className="text-lg text-gray-700 mb-4">
            Give your company a faster, more agile way to work with freelancers and contractors. Find contract and pay your external workforce in one click, with 100% compliance.
          </p>
          <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-500 transition duration-300">
            BOOK A DEMO
          </button>
        </div>
      </section>
       {/* New Stats Section */}
       <section className="py-12 bg-white">
        <div className="max-w-6xl mx-auto text-center px-4">
          <h2 className="text-3xl font-bold mb-6">Our Achievements</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center">
              <h3 className="text-2xl font-bold">12 Services</h3>
            </div>
            <div className="flex flex-col items-center">
              <h3 className="text-2xl font-bold">200+ Projects</h3>
            </div>
            <div className="flex flex-col items-center">
              <h3 className="text-2xl font-bold">$200k+ Revenue</h3>
            </div>
            <div className="flex flex-col items-center">
              <h3 className="text-2xl font-bold">300+ Happy Clients</h3>
            </div>
          </div>
        </div>
      </section>
      {/* Footer Section */}
<footer className="bg-black text-white py-12 mt-12">
  <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
    {/* Column 1: Logo and Description */}
    <div>
      <h3 className="font-bold text-lg mb-4">LOGO</h3>
      <p className="text-sm leading-relaxed">
        Lorem ipsum dolor sit amet consectetur. Laoreet cras egestas. Lorem ipsum dolor sit amet consectetur. Laoreet cras egestas. Lorem ipsum dolor sit amet consectetur. Laoreet cras egestas. Lorem ipsum dolor sit amet consectetur. Laoreet cras egestas. Lorem ipsum dolor sit amet consectetur. Laoreet cras egestas.
      </p>
    </div>

    {/* Column 2: Services */}
    <div>
      <h3 className="font-bold text-lg mb-4">Services</h3>
      <ul className="text-sm space-y-1">
        <li>Web Development</li>
        <li>UI/UX Design</li>
        <li>Graphic Design</li>
        <li>Business Planning</li>
      </ul>
    </div>

    {/* Column 3: Useful Links */}
    <div>
      <h3 className="font-bold text-lg mb-4">Useful Links</h3>
      <ul className="text-sm space-y-1">
        <li>Lorem</li>
        <li>Contact Us</li>
        <li>Testimonials</li>
      </ul>
    </div>

    {/* Column 4: Follow Us */}
    <div>
      <h3 className="font-bold text-lg mb-4">Follow Us</h3>
      <ul className="text-sm space-y-1">
        <li>Lorem ipsum</li>
        <li>Lorem ipsum</li>
      </ul>
    </div>
  </div>
  
  <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm">
    <p>© Our Company. All rights reserved.</p>
  </div>
</footer>
    </div>
  );
};

export default Services;
