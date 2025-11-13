import React from 'react';
import { Seat } from '../../../types';

interface SeatSelectorProps {
  seats: Seat[];
  selectedSeats: number[];
  onSeatSelect: (seatId: number) => void;
  isLoading?: boolean;
}

const SeatSelector: React.FC<SeatSelectorProps> = ({
  seats,
  selectedSeats,
  onSeatSelect,
  isLoading = false,
}) => {
  const renderSeatGrid = () => {
    const grid = [];
    const rows = 4;
    const cols = 5;

    for (let row = 0; row < rows; row++) {
      const rowSeats = [];
      for (let col = 0; col < cols; col++) {
        const seatIndex = row * cols + col;
        const seat = seats[seatIndex];
        
        if (seat) {
          const isSelected = selectedSeats.includes(seat.id);
          const isAvailable = seat.is_available;

          rowSeats.push(
            <button
              key={seat.id}
              className={`
                w-12 h-12 m-1 rounded-lg border-2 font-semibold transition-all duration-200
                ${isSelected 
                  ? 'bg-blue-600 text-white border-blue-600 transform scale-105' 
                  : isAvailable 
                    ? 'bg-green-100 text-green-800 border-green-300 hover:bg-green-200 hover:scale-105' 
                    : 'bg-red-100 text-red-800 border-red-300 cursor-not-allowed opacity-75'
                }
                ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}
              `}
              disabled={!isAvailable || isLoading}
              onClick={() => onSeatSelect(seat.id)}
              title={isAvailable ? `Seat ${seat.seat_number}` : 'Seat not available'}
            >
              {seat.seat_number}
            </button>
          );
        }
      }
      grid.push(
        <div key={row} className="flex justify-center">
          {rowSeats}
        </div>
      );
    }
    return grid;
  };

  return (
    <div className="p-6 bg-white rounded-lg shadow-lg">
      <div className="text-center mb-6">
        <h3 className="text-xl font-bold text-gray-800">Pilih Kursi</h3>
        <p className="text-gray-600 mt-2">Studio memiliki 20 kursi (4 baris x 5 kolom)</p>
      </div>

      {/* Screen */}
      <div className="mb-8 text-center">
        <div className="bg-gray-800 text-white py-3 mx-auto max-w-md rounded-t-lg transform perspective-1000 rotate-x-5 shadow-lg">
          <span className="text-sm font-semibold">LAYAR</span>
        </div>
        <div className="h-1 bg-gradient-to-t from-gray-400 to-transparent mx-auto max-w-md"></div>
      </div>

      {/* Seat Grid */}
      <div className="mb-6">
        {renderSeatGrid()}
      </div>

      {/* Legend */}
      <div className="flex justify-center space-x-6 text-sm">
        <div className="flex items-center">
          <div className="w-4 h-4 bg-green-100 border-2 border-green-300 rounded mr-2"></div>
          <span>Tersedia</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-blue-600 border-2 border-blue-600 rounded mr-2"></div>
          <span>Dipilih</span>
        </div>
        <div className="flex items-center">
          <div className="w-4 h-4 bg-red-100 border-2 border-red-300 rounded mr-2"></div>
          <span>Tidak Tersedia</span>
        </div>
      </div>

      {selectedSeats.length > 0 && (
        <div className="mt-4 p-3 bg-blue-50 rounded-lg text-center">
          <p className="text-blue-800 font-medium">
            {selectedSeats.length} kursi dipilih
          </p>
        </div>
      )}
    </div>
  );
};

export default SeatSelector;