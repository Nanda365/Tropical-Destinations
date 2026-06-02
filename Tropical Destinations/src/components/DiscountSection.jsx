import React from 'react';
import features from "../assets/features.png"

const DiscountSection = () => {
  return (
    <section className="section-container flex flex-col md:flex-row items-center justify-between py-24 overflow-hidden">
      {/* Left: Content */}
      <div className="flex-1 text-center md:text-left order-2 md:order-1 z-10">
        <span className="text-sm font-bold text-gray-900 tracking-wider mb-4 block">
          STAY TUNED
        </span>
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
          Student discounts<br />
          available.
        </h2>
        <p className="text-xl font-medium text-gray-900 mb-8">
          Get ready for some fun in the sun
        </p>
        <ul className="space-y-4 mb-10 text-textGray text-left max-w-xs mx-auto md:mx-0">
          <li className="flex items-center space-x-3 italic">
            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full"></span>
            <span>Exclusive discounts</span>
          </li>
          <li className="flex items-center space-x-3 italic">
            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full"></span>
            <span>Student benefits</span>
          </li>
          <li className="flex items-center space-x-3 italic">
            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full"></span>
            <span>Flexible booking</span>
          </li>
          <li className="flex items-center space-x-3 italic">
            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full"></span>
            <span>Travel assistance</span>
          </li>
        </ul>
        <button className="btn-primary">Explore More</button>
      </div>

      <div className="flex-1 relative mb-16 md:mb-0 flex justify-center items-center order-1 md:order-2">

        <div className="relative w-[280px] md:w-[400px] animate-[bounce_4s_infinite]">

          <img 
            src={features} 
            alt="Student holding books" 
            className="w-full h-auto z-10 relative drop-shadow-2xl"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1523240715632-d984bc4dd953?auto=format&fit=crop&q=80&w=800";
            }}
          />

          <div className="absolute -top-10 -right-10 w-32 h-32 bg-red-400 rounded-[30%_70%_70%_30%/30%_30%_70%_70%] opacity-80 -z-10 blur-sm"></div>

          <div className="absolute top-1/2 -left-16 w-40 h-40 bg-secondary/40 rounded-full -z-20 blur-xl"></div>
          <div className="absolute top-1/3 -left-10 w-20 h-20 bg-secondary rounded-full opacity-60 -z-10"></div>
          
          <div className="absolute -bottom-8 left-10 w-24 h-24 bg-yellow-400 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] opacity-70 -z-10"></div>
          
          <div className="absolute bottom-1/4 -right-12 w-36 h-36 bg-gray-800 rounded-full opacity-20 blur-2xl -z-20"></div>
          <div className="absolute bottom-1/3 -right-6 w-16 h-16 bg-gray-800 rounded-full opacity-40 -z-10"></div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(DiscountSection);
