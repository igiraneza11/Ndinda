import React, { useState } from 'react';
import { FaTools, FaBuilding, FaBolt, FaSnowflake, FaVideo, FaWrench } from 'react-icons/fa';

function Projects() {
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: "Hotel Electrical Installation",
      category: "electrical",
      image: "https://i.imgur.com/UVpKfll.jpg",
      description: "Complete electrical installation for a 5-star hotel in Kigali, including lighting, power systems, and emergency backup.",
      location: "Kigali, Rwanda",
      duration: "3 months",
      value: "$150,000"
    },
    {
      id: 2,
      title: "Shopping Mall Refrigeration",
      category: "refrigeration",
      image: "https://i.imgur.com/GtEjCUg.jpg",
      description: "Installation and maintenance of commercial refrigeration systems for a major shopping center.",
      location: "Kigali, Rwanda",
      duration: "2 months",
      value: "$80,000"
    },
    {
      id: 3,
      title: "Office Building Construction",
      category: "construction",
      image: "https://i.imgur.com/kLbReMG.jpg",
      description: "Complete construction of a modern office building with state-of-the-art facilities and sustainable design.",
      location: "Kigali, Rwanda",
      duration: "8 months",
      value: "$500,000"
    },
    {
      id: 4,
      title: "Hospital CCTV System",
      category: "cctv",
      image: "https://i.imgur.com/5DOdvKr.jpg",
      description: "Comprehensive CCTV installation for a major hospital, including monitoring and security systems.",
      location: "Kigali, Rwanda",
      duration: "1 month",
      value: "$45,000"
    },
    {
      id: 5,
      title: "Residential Complex Plumbing",
      category: "plumbing",
      image: "https://i.imgur.com/UVpKfll.jpg",
      description: "Complete plumbing system installation for a 50-unit residential complex with modern amenities.",
      location: "Kigali, Rwanda",
      duration: "4 months",
      value: "$120,000"
    },
    {
      id: 6,
      title: "Factory Machinery Maintenance",
      category: "machinery",
      image: "https://i.imgur.com/GtEjCUg.jpg",
      description: "Regular maintenance and repair of industrial machinery for a manufacturing facility.",
      location: "Kigali, Rwanda",
      duration: "Ongoing",
      value: "$25,000/year"
    }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const categories = [
    { id: 'all', name: 'All Projects', icon: FaTools },
    { id: 'electrical', name: 'Electrical', icon: FaBolt },
    { id: 'refrigeration', name: 'Refrigeration', icon: FaSnowflake },
    { id: 'construction', name: 'Construction', icon: FaBuilding },
    { id: 'cctv', name: 'CCTV', icon: FaVideo },
    { id: 'plumbing', name: 'Plumbing', icon: FaWrench },
    { id: 'machinery', name: 'Machinery', icon: FaTools }
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Our Projects</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Explore our portfolio of completed projects across various sectors. 
              Each project showcases our expertise, quality, and commitment to excellence.
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveFilter(category.id)}
                  className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-colors ${
                    activeFilter === category.id
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <IconComponent className="mr-2" />
                  {category.name}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {project.value}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4">{project.description}</p>
                  <div className="flex justify-between items-center text-sm text-gray-500">
                    <span className="flex items-center">
                      <FaBuilding className="mr-1" />
                      {project.location}
                    </span>
                    <span>{project.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Project Statistics</h2>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">150+</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Projects Completed</h3>
              <p className="text-gray-600">Successfully delivered projects across various sectors</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">50+</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Happy Clients</h3>
              <p className="text-gray-600">Satisfied customers who trust our services</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">5+</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Years Experience</h3>
              <p className="text-gray-600">Professional experience in the industry</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-blue-600">100%</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Quality Assurance</h3>
              <p className="text-gray-600">Commitment to excellence in every project</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Client Testimonials</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  J
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">John Smith</h4>
                  <p className="text-gray-600">Hotel Manager</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "NDINDABAHIZIEM LTD delivered exceptional electrical installation services for our hotel. 
                Their professionalism and attention to detail exceeded our expectations."
              </p>
            </div>
            <div className="bg-white p-8 rounded-lg shadow-lg">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg mr-4">
                  M
                </div>
                <div>
                  <h4 className="font-semibold text-gray-800">Mary Johnson</h4>
                  <p className="text-gray-600">Factory Owner</p>
                </div>
              </div>
              <p className="text-gray-600 italic">
                "The machinery maintenance service provided by NDINDABAHIZIEM has kept our factory 
                running smoothly. Their team is reliable and highly skilled."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl mb-8 text-blue-100">
            Let us help you bring your vision to life with our professional services.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              Get a Quote
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Projects; 