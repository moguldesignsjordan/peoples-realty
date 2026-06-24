import React, { useState } from 'react';
import { Menu, X, CheckCircle, Home, Users, Coffee, ArrowRight } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-red-700 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="font-bold text-2xl tracking-tight">The People's Realty</div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 items-center">
            <a href="#" className="hover:text-red-200 transition">Home</a>
            <a href="#" className="hover:text-red-200 transition">About Us</a>
            <a href="#" className="hover:text-red-200 transition">Contact Us</a>
            <button className="bg-white text-red-700 px-6 py-2 rounded-full font-semibold hover:bg-red-100 transition shadow-md">
              Apply Now
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>
      
      {/* Mobile Dropdown */}
      {isOpen && (
        <div className="md:hidden bg-red-800 px-4 pt-2 pb-4 space-y-2">
          <a href="#" className="block py-2 hover:bg-red-700 rounded">Home</a>
          <a href="#" className="block py-2 hover:bg-red-700 rounded">About Us</a>
          <button className="w-full text-left py-2 font-bold">Apply Now</button>
        </div>
      )}
    </nav>
  );
};

const Hero = () => (
  <div className="relative h-[600px] flex items-center justify-center bg-gray-900">
    {/* Background Image with Gradient Overlay */}
    <div className="absolute inset-0">
      {/* Placeholder image - replace this with your suburban house image */}
      <img 
        src="https://images.unsplash.com/photo-1568605114967-8130f3a36994?q=80&w=2070&auto=format&fit=crop" 
        alt="Suburban neighborhood" 
        className="w-full h-full object-cover opacity-60"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
    </div>
    
    <div className="relative z-10 text-center max-w-4xl px-4">
      <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 leading-tight">
        Real Estate For <span className="text-red-500">Real People</span> <br/>
        In Southeast Michigan
      </h1>
      <p className="text-gray-200 text-lg md:text-xl mb-8 max-w-2xl mx-auto drop-shadow-md">
        Personal, transparent guidance for buying, selling, and investing. 
        Zero-down paths available when you qualify.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <button className="bg-red-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-red-700 transition shadow-lg hover:shadow-red-500/25">
          Get Pre-Approved
        </button>
        <button className="bg-transparent border-2 border-white text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-white hover:text-red-700 transition">
          View Listings
        </button>
      </div>
    </div>
  </div>
);

const Stats = () => {
  const stats = [
    { icon: <Home size={32} />, value: "300+", label: "Homes Sold" },
    { icon: <CheckCircle size={32} />, value: "400+", label: "Satisfied Clients" },
    { icon: <Coffee size={32} />, value: "10+", label: "Years Experience" },
  ];

  return (
    <div className="bg-white py-12 -mt-16 relative z-20 max-w-6xl mx-auto rounded-xl shadow-xl flex flex-col md:flex-row justify-around items-center space-y-8 md:space-y-0 mx-4 md:mx-auto border-b-4 border-red-600">
      {stats.map((stat, idx) => (
        <div key={idx} className="flex items-center space-x-4">
          <div className="bg-red-100 p-3 rounded-full text-red-600">
            {stat.icon}
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
            <div className="text-gray-600 font-medium">{stat.label}</div>
          </div>
        </div>
      ))}
    </div>
  );
};

const ProcessStep = ({ number, title, desc }) => (
  <div className="group relative bg-white p-8 rounded-2xl border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1">
    <div className="text-6xl font-black text-red-50 absolute top-4 right-4 z-0 group-hover:text-red-100 transition-colors">
      {number}
    </div>
    <div className="relative z-10">
      <h3 className="text-2xl font-bold text-gray-900 mb-3">{title}</h3>
      <div className="w-12 h-1 bg-red-600 mb-4 rounded-full"></div>
      <p className="text-gray-600 leading-relaxed">
        {desc}
      </p>
    </div>
  </div>
);

const HowItWorks = () => (
  <section className="py-20 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4">
      <div className="text-center mb-16">
        <h2 className="text-red-600 font-bold tracking-wide uppercase mb-2">Process</h2>
        <h3 className="text-4xl font-bold text-gray-900">How It Works</h3>
      </div>
      
      <div className="grid md:grid-cols-3 gap-8">
        <ProcessStep 
          number="01" 
          title="Submit Application" 
          desc="Qualified buyers can secure an FHA loan with as little as $0 down by leveraging down payment assistance."
        />
        <ProcessStep 
          number="02" 
          title="Easy Approval" 
          desc="FHA loans are ideal for first-time homebuyers or those with less-than-perfect credit. We make it simple."
        />
        <ProcessStep 
          number="03" 
          title="Closing" 
          desc="We handle the heavy lifting so you can focus on the best part: getting the keys to your dream home."
        />
      </div>
    </div>
  </section>
);

const PersonalTouch = () => (
  <section className="py-20 bg-white">
    <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row items-center gap-12">
      <div className="md:w-1/2 relative">
        <div className="absolute -top-4 -left-4 w-full h-full bg-red-100 rounded-3xl z-0"></div>
        {/* Placeholder for the realtor image */}
        <img 
          src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop" 
          alt="Realtor and Client" 
          className="relative z-10 rounded-3xl shadow-lg w-full object-cover h-[500px]" 
        />
      </div>
      <div className="md:w-1/2">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Invest With Clarity
        </h2>
        <p className="text-gray-600 text-lg mb-6 leading-relaxed">
          "My approach is accommodating and communicative to get things done in real lifetime! 
          My clients become like family to me, and I am here to help your success in all your real estate endeavors."
        </p>
        <button className="flex items-center space-x-2 text-red-600 font-bold hover:space-x-4 transition-all group">
          <span>Read More About Us</span>
          <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  </section>
);

const Footer = () => (
  <footer className="bg-gray-900 text-white py-12">
    <div className="max-w-7xl mx-auto px-4 text-center">
      <h2 className="text-3xl font-bold mb-6">Unlock Your Dream Home Today!</h2>
      <p className="text-gray-400 mb-8 max-w-xl mx-auto">We encourage clients to actively participate in discussions, share their ideas, and feedback.</p>
      <div className="flex justify-center gap-4">
        <button className="bg-red-600 px-8 py-3 rounded-full font-bold hover:bg-red-700 transition">Get Started</button>
        <button className="border border-gray-600 px-8 py-3 rounded-full font-bold hover:bg-gray-800 transition">Contact Us</button>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-800 text-gray-500 text-sm">
        © 2025 The People's Realty. All rights reserved.
      </div>
    </div>
  </footer>
);

const App = () => {
  return (
    <div className="font-sans text-gray-900 antialiased selection:bg-red-100 selection:text-red-900">
      <Navbar />
      <Hero />
      <Stats />
      <HowItWorks />
      <PersonalTouch />
      <Footer />
    </div>
  );
};

export default App;