import React, { useState } from 'react';

const BookingForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    destination: '',
    date: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Booking submitted:', formData);
    alert('Thank you for your booking request!');
  };

  return (
    <section className="section-container flex justify-center py-24">
      <div className="bg-white p-8 md:p-12 rounded-[40px] shadow-sm w-full max-w-[450px]">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-black text-gray-900 mb-2">Book now</h2>
          <p className="text-textGray">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-bold text-gray-900 mb-2">NAME</label>
            <input
              type="text"
              id="name"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full bg-[#F1F1F1] rounded-2xl py-4 px-6 border-none focus:ring-2 focus:ring-primary/20 text-gray-900 placeholder:text-textGray/50"
              required
            />
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-bold text-gray-900 mb-2">EMAIL</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-[#F1F1F1] rounded-2xl py-4 px-6 border-none focus:ring-2 focus:ring-primary/20 text-gray-900 placeholder:text-textGray/50"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="destination" className="block text-sm font-bold text-gray-900 mb-2">DESTINATION</label>
              <input
                type="text"
                id="destination"
                name="destination"
                placeholder="Where to?"
                value={formData.destination}
                onChange={handleChange}
                className="w-full bg-[#F1F1F1] rounded-2xl py-4 px-6 border-none focus:ring-2 focus:ring-primary/20 text-gray-900 placeholder:text-textGray/50"
                required
              />
            </div>
            <div>
              <label htmlFor="date" className="block text-sm font-bold text-gray-900 mb-2">DATE</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full bg-[#F1F1F1] rounded-2xl py-4 px-6 border-none focus:ring-2 focus:ring-primary/20 text-gray-900 placeholder:text-textGray/50"
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white font-black py-5 rounded-2xl mt-8 hover:bg-gray-800 transition-colors tracking-widest"
          >
            BOOK NOW
          </button>
        </form>
      </div>
    </section>
  );
};

export default React.memo(BookingForm);
