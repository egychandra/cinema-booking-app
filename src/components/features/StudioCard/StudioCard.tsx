import React from 'react';
import { Link } from 'react-router-dom';
import { Studio } from '../../../types';
import { STUDIO_NAMES } from '../../../utils/constants';
import Button from '../../elements/Button/Button';

interface StudioCardProps {
  studio: Studio;
}

const StudioCard: React.FC<StudioCardProps> = ({ studio }) => {
  const studioName = STUDIO_NAMES[studio.id] || `Studio ${studio.id}`;

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:transform hover:-translate-y-1">
      <div className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-xl font-bold text-gray-800 mb-1">{studioName}</h3>
            <p className="text-gray-600 text-sm">
              Kapasitas: {studio.total_seats} kursi
            </p>
          </div>
          <div className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-semibold">
            #{studio.id}
          </div>
        </div>
        
        <div className="mb-4">
          <div className="flex items-center text-sm text-gray-600 mb-2">
            <div className="w-3 h-3 bg-green-400 rounded-full mr-2"></div>
            <span>Fasilitas lengkap</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <div className="w-3 h-3 bg-purple-400 rounded-full mr-2"></div>
            <span>Sound system premium</span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div className="text-sm text-gray-500">
            Studio {studio.id}
          </div>
          <Link to={`/booking/${studio.id}`} className="block w-full sm:w-auto">
            <Button variant="primary" size="sm" className="w-full sm:w-auto">
              Pilih Kursi
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StudioCard;