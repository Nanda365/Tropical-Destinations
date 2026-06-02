import React from 'react';

const Hero = () => {
  return (
    <section className="section-container min-h-[550px] flex flex-col md:flex-row items-center justify-between py-12">
      {/* Left Side: Content */}
      <div className="flex-1 text-center md:text-left z-10">
        <span className="text-sm font-bold text-gray-900 tracking-wider mb-4 block">
          DISCOVER THE WORLD WITH US
        </span>
        <h1 className="text-5xl md:text-7xl font-black text-gray-900 leading-[1.1] mb-6">
          Tropical<br />
          Destinations<br />
          For Student
        </h1>
        <p className="text-base text-textGray mb-10 max-w-md mx-auto md:mx-0">
          Lorem ipsum dolor sit amet consectetur. Sit mattis donec mi bibendum integer rutrum nisi. Mauris ut lectus integer sit scelerisque. 
        </p>
        <button className="btn-primary text-base px-10 py-4 shadow-lg shadow-primary/20">
          Take tour
        </button>
      </div>

      {/* Right Side: Image and Decorative Elements */}
      <div className="flex-1 relative mt-16 md:mt-0 flex justify-center items-center">
        {/* Decorative Circle Background */}
        <div className="absolute w-[300px] h-[300px] md:w-[450px] md:h-[450px] bg-secondary/20 rounded-full -z-10"></div>
        
        {/* Main Image Container */}
        <div className="relative w-[280px] md:w-[400px]">
          <img 
            src="/src/assets/hero.png" 
            alt="Student with books" 
            className="w-full h-auto z-10 relative"
            onError={(e) => {
              e.target.src = "https://images.unsplash.com/photo-1523240715632-d984bc4dd953?auto=format&fit=crop&q=80&w=800";
            }}
          />
          
          {/* Floating Shapes */}
          <div className="absolute -top-6 -left-6 w-12 h-12 bg-red-400 rounded-full opacity-80 animate-bounce"></div>
          <div className="absolute top-1/4 -right-4 w-8 h-8 bg-secondary rounded-full opacity-60"></div>
          <div className="absolute bottom-10 -left-10 w-16 h-16 border-4 border-yellow-400 rounded-full opacity-40"></div>
          <div className="absolute -bottom-4 right-1/4 w-20 h-2 bg-red-400 rounded-full opacity-60 rotate-12"></div>
        </div>
      </div>
    </section>
  );
};

export default React.memo(Hero);
