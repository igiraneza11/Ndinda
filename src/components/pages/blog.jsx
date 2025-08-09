import React, { useState } from 'react';
import { FaCalendar, FaUser, FaTag, FaArrowRight, FaSearch, FaBolt, FaBuilding, FaSnowflake, FaVideo, FaTools } from 'react-icons/fa';

function Blog() {
  const [activeCategory, setActiveCategory] = useState('all');

  const blogPosts = [
    {
      id: 1,
      title: "The Future of Smart Building Technology in Rwanda",
      excerpt: "Explore how smart building technology is transforming the construction industry in Rwanda and what it means for businesses and homeowners.",
      content: "Smart building technology is revolutionizing how we think about construction and maintenance in Rwanda. From automated lighting systems to intelligent climate control, these innovations are not just about convenience—they're about efficiency, sustainability, and cost savings...",
      author: "Jean Ndinda",
      date: "2024-01-15",
      category: "technology",
      image: "https://i.imgur.com/UVpKfll.jpg",
      tags: ["Smart Buildings", "Technology", "Innovation"]
    },
    {
      id: 2,
      title: "Essential Electrical Safety Tips for Homeowners",
      excerpt: "Learn the most important electrical safety practices every homeowner should know to protect their family and property.",
      content: "Electrical safety is crucial for every household. Whether you're doing basic maintenance or planning renovations, understanding electrical safety can prevent accidents and save lives...",
      author: "Pierre Bahizi",
      date: "2024-01-10",
      category: "electrical",
      image: "https://i.imgur.com/GtEjCUg.jpg",
      tags: ["Electrical Safety", "Home Maintenance", "Tips"]
    },
    {
      id: 3,
      title: "Sustainable Construction Practices in Modern Rwanda",
      excerpt: "Discover how sustainable construction practices are shaping the future of building in Rwanda and their environmental benefits.",
      content: "Sustainable construction is more than just a trend—it's a necessity for Rwanda's future. From using locally sourced materials to implementing energy-efficient designs, sustainable practices are becoming standard in modern construction...",
      author: "Marie Uwimana",
      date: "2024-01-05",
      category: "construction",
      image: "https://i.imgur.com/kLbReMG.jpg",
      tags: ["Sustainability", "Construction", "Environment"]
    },
    {
      id: 4,
      title: "Choosing the Right CCTV System for Your Business",
      excerpt: "A comprehensive guide to selecting the perfect CCTV system for your business security needs and budget.",
      content: "Selecting the right CCTV system for your business involves understanding your specific security needs, budget constraints, and technical requirements. With so many options available, it's important to make an informed decision...",
      author: "Alex Ndayisaba",
      date: "2023-12-28",
      category: "security",
      image: "https://i.imgur.com/5DOdvKr.jpg",
      tags: ["CCTV", "Security", "Business"]
    },
    {
      id: 5,
      title: "Energy-Efficient HVAC Systems: What You Need to Know",
      excerpt: "Understanding energy-efficient HVAC systems and how they can reduce your energy costs while improving comfort.",
      content: "Energy-efficient HVAC systems are becoming increasingly important as energy costs rise and environmental concerns grow. Modern systems offer significant advantages over traditional options...",
      author: "Sarah Mukamana",
      date: "2023-12-20",
      category: "refrigeration",
      image: "https://i.imgur.com/UVpKfll.jpg",
      tags: ["HVAC", "Energy Efficiency", "Climate Control"]
    },
    {
      id: 6,
      title: "NDINDABAHIZIEM LTD: Our Journey to Excellence",
      excerpt: "A look back at our company's growth and achievements over the past five years in Rwanda's construction industry.",
      content: "Five years ago, NDINDABAHIZIEM LTD started with a simple mission: to provide exceptional maintenance and construction services to the people of Rwanda. Today, we're proud to look back at our journey and the impact we've made...",
      author: "Jean Ndinda",
      date: "2023-12-15",
      category: "company",
      image: "https://i.imgur.com/GtEjCUg.jpg",
      tags: ["Company News", "Anniversary", "Growth"]
    }
  ];

  const categories = [
    { id: 'all', name: 'All Posts', icon: FaTools },
    { id: 'technology', name: 'Technology', icon: FaBolt },
    { id: 'electrical', name: 'Electrical', icon: FaBolt },
    { id: 'construction', name: 'Construction', icon: FaBuilding },
    { id: 'security', name: 'Security', icon: FaVideo },
    { id: 'refrigeration', name: 'Refrigeration', icon: FaSnowflake },
    { id: 'company', name: 'Company News', icon: FaTools }
  ];

  const filteredPosts = activeCategory === 'all' 
    ? blogPosts 
    : blogPosts.filter(post => post.category === activeCategory);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-500 to-blue-700 text-white py-16">
        <div className="container mx-auto px-6">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Blog & News</h1>
            <p className="text-xl text-blue-100 max-w-3xl mx-auto">
              Stay updated with the latest industry insights, technical tips, and company news. 
              Our experts share their knowledge to help you make informed decisions.
            </p>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  className={`flex items-center px-6 py-3 rounded-lg font-semibold transition-colors ${
                    activeCategory === category.id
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

      {/* Featured Post */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Featured Article</h2>
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="md:flex">
              <div className="md:w-1/2">
                <img 
                  src={blogPosts[0].image} 
                  alt={blogPosts[0].title} 
                  className="w-full h-64 md:h-full object-cover"
                />
              </div>
              <div className="md:w-1/2 p-8">
                <div className="flex items-center text-sm text-gray-500 mb-4">
                  <FaCalendar className="mr-2" />
                  <span>{formatDate(blogPosts[0].date)}</span>
                  <FaUser className="ml-4 mr-2" />
                  <span>{blogPosts[0].author}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">{blogPosts[0].title}</h3>
                <p className="text-gray-600 mb-6">{blogPosts[0].excerpt}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {blogPosts[0].tags.map((tag, index) => (
                    <span key={index} className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <button className="bg-blue-600 text-white px-6 py-2 rounded-lg font-semibold hover:bg-blue-700 transition-colors flex items-center">
                  Read More
                  <FaArrowRight className="ml-2" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Latest Articles</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredPosts.slice(1).map((post) => (
              <article key={post.id} className="bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center text-sm text-gray-500 mb-3">
                    <FaCalendar className="mr-2" />
                    <span>{formatDate(post.date)}</span>
                    <FaUser className="ml-4 mr-2" />
                    <span>{post.author}</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-3">{post.title}</h3>
                  <p className="text-gray-600 mb-4">{post.excerpt}</p>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {post.tags.map((tag, index) => (
                      <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button className="text-blue-600 font-semibold hover:text-blue-800 transition-colors flex items-center">
                    Read More
                    <FaArrowRight className="ml-2" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-16 bg-blue-600 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-4">Stay Updated</h2>
          <p className="text-xl mb-8 text-blue-100 max-w-2xl mx-auto">
            Subscribe to our newsletter to receive the latest industry insights, 
            technical tips, and company updates directly in your inbox.
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 rounded-l-lg border-0 focus:ring-2 focus:ring-white"
              />
              <button className="bg-white text-blue-600 px-6 py-3 rounded-r-lg font-semibold hover:bg-gray-100 transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">Popular Topics</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBolt className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Electrical Safety</h3>
              <p className="text-gray-600 text-sm">Essential tips and guidelines for electrical safety</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaBuilding className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Construction Tips</h3>
              <p className="text-gray-600 text-sm">Best practices for construction and renovation</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaVideo className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Security Systems</h3>
              <p className="text-gray-600 text-sm">Modern security solutions for homes and businesses</p>
            </div>
            <div className="bg-white rounded-lg shadow-lg p-6 text-center hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaSnowflake className="text-blue-600 text-2xl" />
              </div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">HVAC & Cooling</h3>
              <p className="text-gray-600 text-sm">Energy-efficient climate control solutions</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Blog; 