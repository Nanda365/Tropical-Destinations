import React from 'react';

const Footer = () => {
  const links = [
    { name: 'Privacy Policy', path: '#' },
    { name: 'Terms of Use', path: '#' },
    { name: 'Student Discount', path: '#' },
    { name: 'Travel', path: '#' },
    { name: 'Membership', path: '#' },
    { name: 'About', path: '#' },
  ];

  return (
    <footer className="section-container py-24 text-center">
      <div className="max-w-2xl mx-auto mb-16">
        <h2 className="text-3xl md:text-4xl font-black text-gray-900 mb-6 leading-tight">
          Student Special: Discounted rates<br />
          on tropical getaways!
        </h2>
        <p className="text-textGray">
          Let’s embodies your next Tropical Destinations for student
        </p>
      </div>

      <div className="flex flex-wrap justify-center items-center gap-x-8 gap-y-4">
        {links.map((link) => (
          <a
            key={link.name}
            href={link.path}
            className="text-sm font-medium text-gray-900 hover:text-primary transition-colors"
          >
            {link.name}
          </a>
        ))}
      </div>
    </footer>
  );
};

export default React.memo(Footer);
