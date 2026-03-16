import React from 'react';
import imageSrc1 from '../assets/img1.png'; 
import imageSrc2 from '../assets/i.png'; // Adjust path for 2nd image
import imageSrc3 from '../assets/3.png'; // Adjust path for 3rd image
import imageSrc4 from '../assets/1.png'; // Adjust path for 4th image
import imageSrc5 from '../assets/5.png'; 
import imageSrc6 from '../assets/6.png'; 
import bgImage from '../assets/111.png';

const Home = () => {
  return (
    <div className="container mx-auto px-4 py-6"> 
    {/* Large Background Image Section at the Top */}
    <div 
        className="relative w-full h-screen bg-cover bg-center flex items-center justify-center text-center px-4"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        <div className="relative z-10 max-w-4xl text-white">
          <h1 className="text-5xl font-bold mb-4">Empowering Your Business with IT Innovation</h1>
          <p className="text-lg mb-8">
            We specialize in delivering cutting-edge IT services tailored to meet the unique needs of businesses across industries. Our expert team is dedicated to providing comprehensive solutions that drive efficiency, enhance security, and foster innovation.
          </p>
          <div className="flex space-x-4 justify-center">
            <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-500 transition duration-300">
              BOOK A DEMO
            </button>
            <button className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-500 transition duration-300">
              REQUEST A QUOTE
            </button>
          </div>
        </div>
      </div>
    
      {/* Home Page Content */}
<div className="flex flex-col items-center justify-center">
  
<img 
  src={imageSrc1} 
  alt="Centered" 
  className="w-80 h-80 object-contain mb-4"
/>


  <p className="text-xl font-dubai font-bold mb-2">
    Empowering Your Business with IT Innovation Give your company a faster, more agile way to work with freelancers and
contractors. Findcontract and pay yor external workforce in one click, eith 100%
compliance.
  </p>
  
</div>

      {/* First IT Section with Grey Background */}
      <section className="bg-gray-200 py-8 mt-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-4 text-gray-800">That Loot</h2>
          <p className="text-lg text-gray-700 mb-4">
          Give your company a faster, more agile way to work with freelancers and contractors. Find contract and
          pay yor external workforce in one click, eith 100% compliance.
          </p>
        </div>
      </section>

      {/* Quote Line with Blue Underline */}
      <div className="flex justify-center mt-8">
        <blockquote className="text-2xl font-semibold text-center text-gray-800">
          <span className="underline decoration-blue-500 decoration-4">Everything you need to get ahead </span>
        </blockquote>
      </div>

      {/* Section with Image on Left and Text on Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 items-center">
        {/* Left Image */}
        <div className="flex justify-center">
          <img 
            src={imageSrc4} 
            alt="Professional" 
            className="w-80 h-80 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Right Text */}
<div className="text-left">
  <h3 className="text-2xl font-bold text-gray-800 mb-4">The Fastest Hiring and Payments</h3>
  <p className="text-lg text-gray-700 mb-4">
    We specialize in delivering cutting-edge IT services tailored to meet the unique needs of businesses across industries. Our expert team is dedicated to providing comprehensive solutions that drive efficiency, enhance security, and foster innovation.
  </p>
  
  <ul className="text-lg text-gray-700 mb-4 list-disc list-inside">
    <li>Managed IT Services</li>
    <li>Cloud Solutions</li>
    <li>Cybersecurity</li>
    <li>IT Consulting</li>
  </ul>

  <p className="text-lg text-gray-700 mb-4">Pay your external workforce in one click.</p>
</div>

      </div>

      {/* Section with Text on Left and Image on Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 items-center">
        {/* Left Text */}
        <div className="text-left">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">The Fastest Hiring and Payments</h3>
          <p className="text-lg text-gray-700 mb-4">
            Our team of skilled developers and IT experts provide customized solutions, including cloud computing, software development, and digital transformation.
          </p>
          <ul className="text-lg text-gray-700 mb-4 list-disc list-inside">
    <li>Managed IT Services</li>
    <li>Cloud Solutions</li>
    <li>Cybersecurity</li>
    <li>IT Consulting</li>
  </ul>
          <p className="text-lg text-gray-700 mb-4">
            We offer a wide range of services to help your business succeed in the digital world, from web and mobile development to cybersecurity.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img 
            src={imageSrc2} 
            alt="Professional" 
            className="w-80 h-80 object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>
      {/* Section with Image on Left and Text on Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 items-center">
        {/* Left Image */}
        <div className="flex justify-center">
          <img 
            src={imageSrc4} 
            alt="Professional" 
            className="w-80 h-80 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Right Text */}
<div className="text-left">
  <h3 className="text-2xl font-bold text-gray-800 mb-4">The Fastest Hiring and Payments</h3>
  <p className="text-lg text-gray-700 mb-4">
    We specialize in delivering cutting-edge IT services tailored to meet the unique needs of businesses across industries. Our expert team is dedicated to providing comprehensive solutions that drive efficiency, enhance security, and foster innovation.
  </p>
  
  <ul className="text-lg text-gray-700 mb-4 list-disc list-inside">
    <li>Managed IT Services</li>
    <li>Cloud Solutions</li>
    <li>Cybersecurity</li>
    <li>IT Consulting</li>
  </ul>

  <p className="text-lg text-gray-700 mb-4">Pay your external workforce in one click.</p>
</div>

      </div>

      {/* New Section with Updated Content */}
<div className="bg-gray-200 py-8 mt-8">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-2xl font-bold mb-4 text-gray-800">THAT LOT</h2>
    <p className="text-lg text-gray-700 mb-4">
      Give your company a faster, more agile way to work with freelancers and contractors. Find contracts and pay your external workforce in one click, with 100% compliance.
    </p>
    <button className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300">
      BOOK A DEMO
    </button>
  </div>
</div>


      {/* New Section with Full Width and Black Background */}
      <div className="bg-black text-white py-8 mt-8">
        <div className="max-w-7xl mx-auto flex justify-center space-x-4">
          <img src={imageSrc3} alt="" className="w-1/4 h-auto" />
          <img src={imageSrc4} alt="" className="w-1/4 h-auto" />
          <img src={imageSrc5} alt="" className="w-1/4 h-auto" />
          <img src={imageSrc6} alt="" className="w-1/4 h-auto" />
        </div>
      </div>
    {/* New Section with Updated Content */}
    <div className="bg-gray-200 py-8 mt-8">
  <div className="max-w-4xl mx-auto text-center">
    <h2 className="text-2xl font-bold mb-4 text-gray-800">THAT LOT</h2>
    <p className="text-lg text-gray-700 mb-4">
      Give your company a faster, more agile way to work with freelancers and contractors. Find contracts and pay your external workforce in one click, with 100% compliance.
    </p>
    <button className="bg-blue-500 text-white py-2 px-4 rounded-lg hover:bg-blue-600 transition duration-300">
      BOOK A DEMO
    </button>
  </div>
</div>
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

export default Home;
