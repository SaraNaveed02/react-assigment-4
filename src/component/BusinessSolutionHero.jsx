import React from 'react';
import img4 from "../assets/img4.png";
const BusinessSolutionHero = () => {
  return (
    <section className="bg-white py-16 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        
        {/* Left Content Side */}
        <div className="flex-1 space-y-6">
          <h1 className="text-4xl md:text-5xl font-light text-gray-900 leading-tight">
            Looking for a <span className="font-bold">solution</span> <br />
            for your business?
          </h1>
          
          <p className="text-lg text-gray-500 max-w-lg leading-relaxed">
            Check out Sogolytics enterprise feedback and experience management platform.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <button className="bg-[#00bcd4] hover:bg-[#00acc1] text-white font-semibold py-3 px-8 rounded-sm transition-colors duration-200">
              Learn more
            </button>
            <button className="border-2 border-[#00bcd4] text-[#00bcd4] hover:bg-[#00bcd4] hover:text-white font-semibold py-3 px-8 rounded-sm transition-all duration-200">
              Schedule a consultation
            </button>
          </div>
        </div>

        {/* Right Image Side */}
        <div className="flex-1 w-full">
          <div className="relative aspect-square md:aspect-4/3 overflow-hidden rounded-sm shadow-sm">
            <img 
              src={img4}
              alt="Person working on laptop" 
              className="w-full h-full object-cover"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default BusinessSolutionHero;