import React, { useState, useMemo, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Search } from 'lucide-react';
import DestinationCard from './DestinationCard';

const DestinationGrid = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8; // For 2 rows of 4 cards on desktop

  // Mock data to match the screenshots
  const mockDestinations = [
    { id: 1, name: "Harvard University", location: "Cambridge, Massachusetts, UK", rating: "4.8", category: "Education", image: "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=800" },
    { id: 2, name: "Oxford University", location: "Oxford, England", rating: "4.9", category: "Education", image: "https://images.unsplash.com/photo-1544144433-d50aff500b91?auto=format&fit=crop&q=80&w=800" },
    { id: 3, name: "Stanford University", location: "Stanford, California", rating: "4.7", category: "Education", image: "https://images.unsplash.com/photo-1581362072978-14998d01fdaa?auto=format&fit=crop&q=80&w=800" },
    { id: 4, name: "Nanyang Technical", location: "Nanyang, Singapore", rating: "4.5", category: "Education", image: "https://images.unsplash.com/photo-1560523160-754a9e25c68f?auto=format&fit=crop&q=80&w=800" },
    { id: 5, name: "University of Tokyo", location: "Tokyo, Japan", rating: "4.6", category: "Education", image: "https://images.unsplash.com/photo-1590012314607-cda9d9b6a2a1?auto=format&fit=crop&q=80&w=800" },
    { id: 6, name: "ETH Zurich", location: "Zurich, Switzerland", rating: "4.8", category: "Education", image: "https://images.unsplash.com/photo-1559135197-8a45ea74d367?auto=format&fit=crop&q=80&w=800" },
    { id: 7, name: "University of Toronto", location: "Toronto, Canada", rating: "4.7", category: "Education", image: "https://images.unsplash.com/photo-1592280771190-3e2e4d571952?auto=format&fit=crop&q=80&w=800" },
    { id: 8, name: "Yale University", location: "New Haven, Connecticut", rating: "4.8", category: "Education", image: "https://images.unsplash.com/photo-1606140882191-447a192d1377?auto=format&fit=crop&q=80&w=800" },
  ];

  const filteredDestinations = useMemo(() => {
    return mockDestinations.filter((dest) =>
      dest.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  const totalPages = Math.ceil(filteredDestinations.length / itemsPerPage);
  
  const displayedDestinations = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredDestinations.slice(start, start + itemsPerPage);
  }, [filteredDestinations, currentPage]);

  const handleSearch = useCallback((e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  }, []);

  return (
    <section id="destinations" className="section-container">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 space-y-6 md:space-y-0">
        <h2 className="text-4xl font-black text-gray-900">Our Destinations</h2>
        
        {/* Search Bar */}
        <div className="relative w-full md:w-[350px]">
          <input
            type="text"
            placeholder="Search Destination"
            value={searchTerm}
            onChange={handleSearch}
            className="w-full bg-white rounded-2xl py-4 pl-12 pr-4 shadow-sm border-none focus:ring-2 focus:ring-primary/20 text-gray-900 placeholder:text-textGray"
          />
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-textGray" />
        </div>
      </div>

      {filteredDestinations.length === 0 ? (
        <div className="text-center py-20 bg-white rounded-3xl shadow-sm border border-gray-100">
          <p className="text-xl font-medium text-textGray italic">"No such destination found"</p>
        </div>
      ) : (
        <>
          {/* Grid - 4 columns on desktop */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex justify-center items-center mt-16 space-x-6">
            <button 
              onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="p-2 text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-100 rounded-full transition-colors"
            >
              <ChevronLeft className="w-8 h-8" />
            </button>
            
            <span className="text-xl font-bold text-gray-900">
              {currentPage} / {totalPages || 1}
            </span>
            
            <button 
              onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages || totalPages === 0}
              className="p-2 text-gray-900 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-gray-100 rounded-full transition-colors"
            >
              <ChevronRight className="w-8 h-8" />
            </button>
          </div>
        </>
      )}
    </section>
  );
};

export default React.memo(DestinationGrid);
