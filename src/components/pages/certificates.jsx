import React from 'react';
import { FaLinkedin, FaEnvelope, FaPhone, FaTools, FaBolt, FaBuilding, FaSnowflake, FaVideo, FaWrench } from 'react-icons/fa';

function Certificate() {
  const teamMembers = [
    {
      id: 1,
      name: "Jean Ndinda",
      position: "CEO & Founder",
      image: "https://i.imgur.com/UVpKfll.jpg",
      email: "jean.ndinda@ndindabahiziem.com",
      phone: "+250 782 177 952",
      linkedin: "#",
      department: "Management",
      experience: "10+ years",
      expertise: ["Strategic Planning", "Business Development", "Project Management"],
      bio: "Jean founded NDINDABAHIZIEM LTD with a vision to provide comprehensive maintenance and construction services. With over 10 years of experience in the industry, he leads the company with passion and dedication."
    },
    {
      id: 2,
      name: "Pierre Bahizi",
      position: "Technical Director",
      image: "https://i.imgur.com/GtEjCUg.jpg",
      email: "pierre.bahizi@ndindabahiziem.com",
      phone: "+250 788 123 456",
      linkedin: "#",
      department: "Engineering",
      experience: "8+ years",
      expertise: ["Electrical Engineering", "System Design", "Quality Control"],
      bio: "Pierre oversees all technical operations and ensures the highest standards of quality in every project. His expertise in electrical engineering has been instrumental in our success."
    },
    {
      id: 3,
      name: "Marie Uwimana",
      position: "Construction Manager",
      image: "https://i.imgur.com/kLbReMG.jpg",
      email: "marie.uwimana@ndindabahiziem.com",
      phone: "+250 789 456 789",
      linkedin: "#",
      department: "Construction",
      experience: "7+ years",
      expertise: ["Building Construction", "Project Planning", "Site Management"],
      bio: "Marie manages our construction projects with precision and attention to detail. Her experience in large-scale construction projects ensures timely delivery and quality results."
    },
    {
      id: 4,
      name: "David Niyonzima",
      position: "Electrical Engineer",
      image: "https://i.imgur.com/5DOdvKr.jpg",
      email: "david.niyonzima@ndindabahiziem.com",
      phone: "+250 787 123 456",
      linkedin: "#",
      department: "Electrical",
      experience: "6+ years",
      expertise: ["Electrical Installations", "Power Systems", "Maintenance"],
      bio: "David specializes in electrical installations and power systems. His technical expertise ensures reliable and safe electrical solutions for all our clients."
    },
    {
      id: 5,
      name: "Sarah Mukamana",
      position: "Refrigeration Specialist",
      image: "https://i.imgur.com/UVpKfll.jpg",
      email: "sarah.mukamana@ndindabahiziem.com",
      phone: "+250 786 789 123",
      linkedin: "#",
      department: "Refrigeration",
      experience: "5+ years",
      expertise: ["HVAC Systems", "Refrigeration", "Climate Control"],
      bio: "Sarah is our expert in refrigeration and HVAC systems. Her knowledge ensures optimal performance and energy efficiency for all cooling systems we install."
    },
    {
      id: 6,
      name: "Alex Ndayisaba",
      position: "CCTV & Security Specialist",
      image: "https://i.imgur.com/GtEjCUg.jpg",
      email: "alex.ndayisaba@ndindabahiziem.com",
      phone: "+250 785 456 789",
      linkedin: "#",
      department: "Security",
      experience: "4+ years",
      expertise: ["CCTV Installation", "Security Systems", "Monitoring"],
      bio: "Alex specializes in CCTV and security system installations. His expertise in modern security technologies provides comprehensive protection for our clients."
    }
  ];

  const departments = [
    { id: 'management', name: 'Management', icon: FaTools, color: 'bg-blue-100 text-blue-600' },
    { id: 'engineering', name: 'Engineering', icon: FaBolt, color: 'bg-green-100 text-green-600' },
    { id: 'construction', name: 'Construction', icon: FaBuilding, color: 'bg-yellow-100 text-yellow-600' },
    { id: 'electrical', name: 'Electrical', icon: FaBolt, color: 'bg-red-100 text-red-600' },
    { id: 'refrigeration', name: 'Refrigeration', icon: FaSnowflake, color: 'bg-cyan-100 text-cyan-600' },
    { id: 'security', name: 'Security', icon: FaVideo, color: 'bg-purple-100 text-purple-600' }
  ];

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Certifications & Awards</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                            NDINDABAHIZIEM LTD is fully licensed and certified to provide professional 
              maintenance and construction services across Rwanda.
            </p>
          </div>
        </div>
      </section>

      {/* Team Overview */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Certificates</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <div key={member.id} className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <div className="relative">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                    {member.experience}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                  <p className="text-blue-600 font-semibold mb-3">{member.position}</p>
                  <p className="text-gray-600 mb-4">{member.bio}</p>
                  
                  <div className="mb-4">
                    <h4 className="font-semibold text-gray-800 mb-2">Expertise:</h4>
                    <div className="flex flex-wrap gap-2">
                      {member.expertise.map((skill, index) => (
                        <span key={index} className="bg-gray-100 text-gray-700 px-2 py-1 rounded text-sm">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                    <div className="flex space-x-3">
                      <a href={`mailto:${member.email}`} className="text-blue-600 hover:text-blue-800">
                        <FaEnvelope />
                      </a>
                      <a href={`tel:${member.phone}`} className="text-green-600 hover:text-green-800">
                        <FaPhone />
                      </a>
                      <a href={member.linkedin} className="text-blue-700 hover:text-blue-900">
                        <FaLinkedin />
                      </a>
                    </div>
                    <span className="text-sm text-gray-500">{member.department}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Departments</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {departments.map((dept) => {
              const IconComponent = dept.icon;
              return (
                <div key={dept.id} className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-6 ${dept.color}`}>
                    <IconComponent className="text-2xl" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-4">{dept.name}</h3>
                  <p className="text-gray-600">
                    Our {dept.name.toLowerCase()} team specializes in delivering high-quality services 
                    with attention to detail and professional standards.
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Values */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Our Team Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaTools className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Expertise</h3>
              <p className="text-gray-600">
                Each team member brings specialized knowledge and years of experience 
                to ensure the highest quality of service delivery.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBolt className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Innovation</h3>
              <p className="text-gray-600">
                We continuously embrace new technologies and methods to provide 
                cutting-edge solutions for our clients.
              </p>
            </div>
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBuilding className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">Collaboration</h3>
              <p className="text-gray-600">
                Our team works together seamlessly to deliver comprehensive solutions 
                that meet and exceed client expectations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Team */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Team</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-3xl mx-auto">
            We're always looking for talented professionals to join our growing team. 
            If you're passionate about excellence and innovation, we'd love to hear from you.
          </p>
          <div className="flex flex-col md:flex-row justify-center gap-4">
            <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
              View Openings
            </button>
            <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-blue-600 transition-colors">
              Send Resume
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Certificate; 