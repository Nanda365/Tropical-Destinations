import React from 'react';

const TestimonialCard = ({ name, review, avatar, className }) => (
  <div className={`bg-white p-6 rounded-3xl shadow-md flex items-center space-x-4 max-w-[320px] ${className}`}>
    <img src={avatar} alt={name} className="w-14 h-14 rounded-full object-cover" />
    <div>
      <h4 className="font-bold text-gray-900">{name}</h4>
      <p className="text-sm text-textGray leading-tight">{review}</p>
    </div>
  </div>
);

const AdventureSection = () => {
  const testimonials = [
    {
      name: "Jenny Wilson",
      review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      avatar: "https://i.pravatar.cc/150?u=jenny"
    },
    {
      name: "Guy Hawkins",
      review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      avatar: "https://i.pravatar.cc/150?u=guy"
    },
    {
      name: "Cody Fisher",
      review: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      avatar: "https://i.pravatar.cc/150?u=cody"
    }
  ];

  return (
    <section className="section-container flex flex-col-reverse md:flex-row items-center justify-between py-24 relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-[600px] h-[600px] border-[60px] border-secondary/5 rounded-full -z-10"></div>

      {/* Left: Testimonial Cards (Stacked/Overlapping) */}
      <div className="flex-1 mt-16 md:mt-0 flex flex-col items-center md:items-start space-y-[-20px] md:space-y-[-40px] md:pl-12">
        {testimonials.map((t, i) => (
          <TestimonialCard 
            key={i} 
            {...t} 
            className={`${i === 1 ? 'md:ml-20 z-10' : 'z-0'} transform transition-transform hover:scale-105`} 
          />
        ))}
      </div>

      {/* Right: Content */}
      <div className="flex-1 text-center md:text-left md:pl-20">
        <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 leading-tight">
          Tropical Adventure<br />
          for Student
        </h2>
        <p className="text-xl font-medium text-gray-900 mb-8">
          Student tropical holiday packages
        </p>
        <ul className="space-y-4 mb-10 text-textGray text-left max-w-xs mx-auto md:mx-0">
          <li className="flex items-center space-x-3 italic">
            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full"></span>
            <span>Best prices</span>
          </li>
          <li className="flex items-center space-x-3 italic">
            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full"></span>
            <span>Accommodation</span>
          </li>
          <li className="flex items-center space-x-3 italic">
            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full"></span>
            <span>Student-friendly</span>
          </li>
          <li className="flex items-center space-x-3 italic">
            <span className="w-1.5 h-1.5 bg-gray-900 rounded-full"></span>
            <span>Travel support</span>
          </li>
        </ul>
        <button className="btn-primary">Explore More</button>
      </div>
    </section>
  );
};

export default React.memo(AdventureSection);
