import React from 'react';
import backgroundImage from '../assets/111.png';
import imageSrc from '../assets/2.png'; // Adjust the path if necessary
import imageSrc2 from '../assets/q.png'; // Adjust the path if necessary
import imageSrc3 from '../assets/o.png'; 



const About = () => {
  return (
    <div className="container mx-auto px-4 py-6">
      
    {/* Background Image Section */}
    <div
     className="relative h-screen bg-cover bg-center" // Use h-screen to make it take full viewport height
     style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="absolute inset-0 bg-black opacity-50"></div> {/* Optional overlay for contrast */}
      <div className="relative z-10 text-white text-center flex flex-col justify-center items-center h-full">
        <h1 className="text-4xl font-bold mb-2">OUR STORY</h1>
        <div className="flex space-x-4 mt-4">
          <button className="bg-blue-500 text-white px-4 py-2 rounded">BOOK A DEMO</button>
          <button className="bg-blue-500 text-white px-4 py-2 rounded">REQUEST A QUOTE</button>
        </div>
      </div>
    </div>
  
      <h1 className="text-3xl font-bold text-center mb-4">Welcome</h1>
      <div className="text-center mb-4">
        <span className="border-b-2 border-blue-500 inline-block w-1/2"></span>
      </div>
      <p className="font-bold text-center mb-2">
        We are committed to delivering exceptional services and solutions to our clients, leveraging technology to enhance business operations and drive growth.
      </p>
      <p className="font-bold text-center mb-2">
        Our team of experts specializes in providing innovative IT solutions tailored to meet the unique needs of your business.
      </p>
      <p className="font-bold text-center mb-2">
        We believe in building strong relationships with our clients, ensuring that we understand their goals and challenges.
      </p>
      <p className="font-bold text-center mb-6">
        Join us on this journey of digital transformation and discover how we can help your business thrive.
      </p>

      {/* Our Mission Section */}
      <h2 className="text-2xl font-bold text-center mb-6">Our Team</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Card 1 */}
        <div className="bg-black text-white rounded-lg shadow-lg p-4 flex flex-col items-center">
          <img src={imageSrc} alt="Mission" className="w-full h-40 object-cover rounded-t-lg" />
          <h3 className="font-bold text-lg mt-4">Member Name</h3>
          <p className="text-center">
            position in company
          </p>
        </div>

        {/* Card 2 */}
        <div className="bg-black text-white rounded-lg shadow-lg p-4 flex flex-col items-center">
          <img src={imageSrc} alt="Mission" className="w-full h-40 object-cover rounded-t-lg" />
          <h3 className="font-bold text-lg mt-4">Memeber Name</h3>
          <p className="text-center">
          position in company
          </p>
        </div>

        {/* Card 3 */}
        <div className="bg-black text-white rounded-lg shadow-lg p-4 flex flex-col items-center">
          <img src={imageSrc} alt="Mission" className="w-full h-40 object-cover rounded-t-lg" />
          <h3 className="font-bold text-lg mt-4">Member Name</h3>
          <p className="text-center">
          position in company
          </p>
        </div>

        {/* Card 4 */}
        <div className="bg-black text-white rounded-lg shadow-lg p-4 flex flex-col items-center">
          <img src={imageSrc} alt="Mission" className="w-full h-40 object-cover rounded-t-lg" />
          <h3 className="font-bold text-lg mt-4">Member Name</h3>
          <p className="text-center">
          position in company
          </p>
        </div>
      </div>

      {/* Section with Image on Left and Text on Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 items-center">
        {/* Left Image */}
        <div className="flex justify-center">
          <img 
            src={imageSrc2}  // Make sure to replace imageSrc with the actual image source
            alt="Professional" 
            className="w-80 h-80 object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Right Text */}
        <div className="text-left">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">OUR Mission</h3>
          <p className="text-lg text-gray-700 mb-4">
          Lorem ipsum dolor sit amet consectetur. At leo ornare
sagittis volutpat feugiat volutpat nisl bibendum. Ac
faucibus enim justo tellus bibendum venenatis vel.
Elementum pellentesque dictum viverra tempor. Odio
pellentesque viverra fringilla eleifend laoreet commodo
odio elementum et. Massa a quis facilisi morbi at sit
consequat. Feugiat gravida justo massa et hac. Varius
sed orci tortor et nibh. Pretium leo donec tortor nibh
non pretium fringilla arcu. Nunc quis velit lacus sit.
          </p>
        </div>
      </div>

      {/* Section with Text on Left and Image on Right */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 items-center">
        {/* Left Text */}
        <div className="text-left">
          <h3 className="text-2xl font-bold text-gray-800 mb-4">Our goals</h3>
          <p className="text-lg text-gray-700 mb-4">
          Lorem ipsum dolor sit amet consectetur. At leo ornare
sagittis volutpat feugiat volutpat nisl bibendum. Ac
faucibus enim justo tellus bibendum venenatis vel.
Elementum pellentesque dictum viverra tempor. Odio
pellentesque viverra fringilla eleifend laoreet commodo
odio elementum et. Massa a quis facilisi morbi at sit
consequat. Feugiat gravida justo massa et hac. Varius
sed orci tortor et nibh. Pretium leo donec tortor nibh
non pretium fringilla arcu. Nunc quis velit lacus sit.
          </p>
          <p className="text-lg text-gray-700 mb-4">
            We offer a wide range of services to help your business succeed in the digital world, from web and mobile development to cybersecurity.
          </p>
        </div>

        {/* Right Image */}
        <div className="flex justify-center">
          <img 
            src={imageSrc3} // Make sure to replace imageSrc2 with the actual image source
            alt="Professional" 
            className="w-80 h-80 object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* Big Black Section */}
      <div className="bg-black text-center py-12">
        {/* Heading */}
        <h2 className="text-4xl font-bold text-white mb-4">Why You Chose Us</h2>
        <div className="border-b-4 border-blue-500 inline-block mb-6"></div>

        {/* Three Small White Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Small Section 1 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-2"> Customer-Centric Approach</h3>
            <p className="text-gray-700">
           
Lorem ipsum dolor sit amet consectetur. Tortor
sapien commodo nisi volutpat. Lobortis
sed.Lorem ipsum dolor sit amet consectetur.
Tortor sapien commodo nisi volutpat. Lobortis.
            </p>
          </div>

          {/* Small Section 2 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Innovation</h3>
            <p className="text-gray-700">
            Lorem ipsum dolor sit amet consectetur. Tortor
sapien commodo nisi volutpat. Lobortis
sed.Lorem ipsum dolor sit amet consectetur.
Tortor sapien commodo nisi volutpat. Lobortis.
            </p>
          </div>

          {/* Small Section 3 */}
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h3 className="text-xl font-semibold mb-2">Reliability</h3>
            <p className="text-gray-700">
            Lorem ipsum dolor sit amet consectetur. Tortor
sapien commodo nisi volutpat. Lobortis
sed.Lorem ipsum dolor sit amet consectetur.
Tortor sapien commodo nisi volutpat. Lobortis.
            </p>
          </div>
        </div>
      </div>

      <h1 className="text-3xl font-bold text-center mb-4">Testimonial</h1>
      {/* Company Info Section */}
<section className="bg-gray-100 py-12 border border-gray-300 shadow-md">
  <div className="max-w-7xl mx-auto px-4">
    {/* Company Name Heading */}
    <h2 className="text-4xl font-bold text-indigo-600 text-center mb-4">Company Name</h2>
    
    {/* Details in Bold Font */}
    <p className="text-lg font-bold text-gray-800 text-center mb-2">
      We are dedicated to providing exceptional services and support to our clients. Our focus is on delivering innovative solutions that drive success and enhance operational efficiency.
    </p>
    <p className="text-lg font-bold text-gray-800 text-center mb-2">
      With a team of experienced professionals, we ensure that every project is executed with precision and care, meeting the highest standards of quality.
    </p>
    <p className="text-lg font-bold text-gray-800 text-center mb-2">
      Our mission is to build long-lasting relationships with our clients by consistently exceeding their expectations and fostering a culture of trust and integrity.
    </p>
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

export default About;
