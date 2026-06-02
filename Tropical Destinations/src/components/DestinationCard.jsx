import React from 'react';
import { Star, MapPin } from 'lucide-react';

const DestinationCard = ({ destination }) => {
  const { name, location, image, rating, category } = destination;

  return (
    <div className="card-style overflow-hidden group">
      {/* Image Container */}
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          onError={(e) => {
            e.target.src = "https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&q=80&w=800";
          }}
        />
        
        {/* Overlay Tags */}
        <div className="absolute top-4 left-4 flex flex-col space-y-2">
          {rating && (
            <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1 shadow-sm">
              <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
              <span className="text-[10px] font-bold text-gray-900">{rating}</span>
            </div>
          )}
        </div>
        
        <div className="absolute bottom-4 right-4">
           <span className="bg-black/50 backdrop-blur-sm text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            {category || 'Education'}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-gray-900 mb-2 truncate group-hover:text-primary transition-colors">
          {name}
        </h3>
        <div className="flex items-center text-textGray text-sm">
          <MapPin className="w-3 h-3 mr-1" />
          <span className="truncate">{location}</span>
        </div>
      </div>
    </div>
  );
};

export default React.memo(DestinationCard);
