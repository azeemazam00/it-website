import React from 'react';
import { useParams } from 'react-router-dom';
import backgroundImage from '../assets/q.png'; // Replace with your image path

const ServiceDetail = () => {
  const { id } = useParams();

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Background Section */}
      <section 
        className="relative h-96 bg-cover bg-center text-white flex flex-col justify-center items-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <h1 className="text-5xl font-bold mb-2">WEB</h1>
        <h2 className="text-4xl font-semibold mb-4">DEVELOPMENT</h2>
        <div className="flex space-x-4">
          <button className="bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600">BOOK A DEMO</button>
          <button className="bg-green-500 text-white px-4 py-2 rounded-md hover:bg-green-600">REQUEST A QUOTE</button>
        </div>
      </section>

      {/* Service Description Section */}
      <div className="mt-8">
        <h1 className="text-4xl font-bold border-b-4 border-blue-500 inline-block">
          Service Description {id}
        </h1>
        <p className="font-bold text-lg mt-4">
          Lorem ipsum dolor sit amet consectetur. Nibh non viverra purus nunc. In suscipit eget tristique pretium. Congue
          quam diam enim mi pellentesque augue arcu. Praesent aliquam dapibus habitant mattis porta lorem porttitor
          lacus commodo. Elementum elementum orci etiam fames venenatis sed. In suscipit eget tristique pretium. Congue
          quam diam enim mi pellentesque augue arcu. Praesent aliquam dapibus habitant mattis porta lorem porttitor
          lacus commodo. Elementum elementum orci etiam fames venenatis sed more.
        </p>
      </div>

      {/* Services Offered Section */}
      <div className="flex flex-wrap lg:flex-nowrap lg:flex-row-reverse items-start mt-8 space-y-6 lg:space-y-0 lg:space-x-6">
        {/* Text Content */}
        <div className="w-full lg:w-1/2 space-y-4">
          <h2 className="text-3xl font-semibold">Our Services</h2>
          <ul className="list-disc list-inside font-bold text-xl">
            <li>Front-End Development</li>
            <li>Back-End Development</li>
            <li>Content Management System (CMS) Integration</li>
            <li>WordPress Development</li>
            <li>Shopify Development</li>
          </ul>
        </div>

        {/* Image */}
        <div className="w-full lg:w-1/2">
          <img src={backgroundImage} alt="Service Illustration" className="w-full h-auto rounded-md shadow-md" />
        </div>
      </div>
      {/* Advantages Section */}
      <div className="mt-8">
        <h2 className="text-3xl font-semibold border-b-4 border-blue-500 inline-block mb-4">Advantages</h2>
        <p  className="list-disc list-inside font-bold text-xl">
          Lorem ipsum dolor sit amet consectetur. Nulla commodo fermentum felis enim eleifend tellus leo hac.
          Tristique morbi suspendisse sit vestibulum euismod sit in aliquam. Ipsum pellentesque aliquam elementum sed.
          Dictum velit eros amet morbi augue egestas. Congue facilisis senectus amet commodo aliquam vitae mi amet duis.
          Arcu malesuada quam arcu consectetur aliquam. Habitasse eu sem vitae vel id diam.
          Euismod in eget risus etiam a nullam. Potenti netus ipsum sit amet in diam sit vel non.
        </p>
      </div>
      {/* Our Process Section */}
      <div className="bg-black text-white py-10 mt-8">
        <h2 className="text-3xl font-semibold text-center mb-8">Our Process</h2>
        <div className="flex flex-col lg:flex-row lg:space-x-6 space-y-6 lg:space-y-0 text-lg px-4 lg:px-16">
  <div className="bg-white text-black p-6 rounded-lg shadow-lg flex-1">
    <h3 className="text-2xl font-bold mb-2 underline">Discovery</h3>
    <p>Lorem ipsum dolor sit amet consectetur. Tortor sapien commodo nisi volutpat. Lobortis sed. Lorem ipsum dolor sit amet consectetur. Tortor sapien commodo nisi volutpat. Lobortis sed.</p>
  </div>
  <div className="bg-white text-black p-6 rounded-lg shadow-lg flex-1">
    <h3 className="text-2xl font-bold mb-2 underline">Planning</h3>
    <p>Lorem ipsum dolor sit amet consectetur. Tortor sapien commodo nisi volutpat. Lobortis sed. Lorem ipsum dolor sit amet consectetur. Tortor sapien commodo nisi volutpat. Lobortis sed.</p>
  </div>
  <div className="bg-white text-black p-6 rounded-lg shadow-lg flex-1">
    <h3 className="text-2xl font-bold mb-2 underline">Execution</h3>
    <p>Lorem ipsum dolor sit amet consectetur. Tortor sapien commodo nisi volutpat. Lobortis sed. Lorem ipsum dolor sit amet consectetur. Tortor sapien commodo nisi volutpat. Lobortis sed.</p>
  </div>
  <div className="bg-white text-black p-6 rounded-lg shadow-lg flex-1">
    <h3 className="text-2xl font-bold mb-2 underline">Evaluation</h3>
    <p>Lorem ipsum dolor sit amet consectetur. Tortor sapien commodo nisi volutpat. Lobortis sed. Lorem ipsum dolor sit amet consectetur. Tortor sapien commodo nisi volutpat. Lobortis sed.</p>
  </div>
</div>
      </div>
      <h1 className="text-3xl font-bold text-center mb-4">Clients Reviews</h1>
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
{/* FAQs Section */}
<div className="bg-gray-100 py-10 mt-8 px-4 lg:px-16">
  <h2 className="text-3xl font-semibold text-center mb-8">FAQs</h2>
  <div className="space-y-4 text-lg">
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md">
      <p>Lorem ipsum dolor sit amet</p>
      <span className="text-blue-500 text-2xl font-bold">+</span>
    </div>
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md">
      <p>Lorem ipsum dolor sit amet consectetur.</p>
      <span className="text-blue-500 text-2xl font-bold">+</span>
    </div>
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md">
      <p>Lorem ipsum dolor sit amet consectetur. Dignissim varius id.</p>
      <span className="text-blue-500 text-2xl font-bold">+</span>
    </div>
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md">
      <p>Lorem ipsum dolor sit amet consectetur. Blandit leo et lectus curabitur aliquam.</p>
      <span className="text-blue-500 text-2xl font-bold">+</span>
    </div>
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md">
      <p>Lorem ipsum dolor sit amet consectetur. Auctor vel phasellus eget consectetur.</p>
      <span className="text-blue-500 text-2xl font-bold">+</span>
    </div>
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md">
      <p>Lorem ipsum dolor sit amet consectetur. Eu nunc eget nunc eget. Habitant quis.</p>
      <span className="text-blue-500 text-2xl font-bold">+</span>
    </div>
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md">
      <p>Lorem ipsum dolor sit amet consectetur.</p>
      <span className="text-blue-500 text-2xl font-bold">+</span>
    </div>
    <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md">
      <p>Lorem ipsum dolor sit amet consectetur. Libero viverra non volutpat pretium placerat platea viverra. Placerat potenti a sit lectus tincidunt venenatis rutrum aliquet tristique. Morbi enim donec</p>
      <span className="text-blue-500 text-2xl font-bold">+</span>
    </div>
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

export default ServiceDetail;
