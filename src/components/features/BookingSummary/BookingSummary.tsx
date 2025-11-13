import React from 'react';
import { Booking } from '../../../types';
import { STUDIO_NAMES, SEAT_PRICE } from '../../../utils/constants';
import QRCode from '../../elements/QRCode/QRCode';

interface BookingSummaryProps {
  booking: Booking;
}

const BookingSummary: React.FC<BookingSummaryProps> = ({ booking }) => {
  const studioName = STUDIO_NAMES[booking.studio_id] || `Studio ${booking.studio_id}`;
  const totalPrice = booking.seat_ids.length * SEAT_PRICE;
  const bookingDate = new Date(booking.created_at).toLocaleDateString('id-ID', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden">
      <div className="p-6 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="text-xl font-bold text-gray-800">Detail Booking</h3>
            <p className="text-gray-600 mt-1">Booking Code: {booking.booking_code}</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-sm font-semibold ${
            booking.status === 'active' 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {booking.status === 'active' ? 'Active' : 'Used'}
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Booking Information */}
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold text-gray-700 mb-3">Informasi Booking</h4>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-600">Nama:</span>
                  <span className="font-medium">{booking.user_name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Email:</span>
                  <span className="font-medium">{booking.user_email}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Studio:</span>
                  <span className="font-medium">{studioName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Jumlah Kursi:</span>
                  <span className="font-medium">{booking.seat_ids.length} kursi</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Harga per Kursi:</span>
                  <span className="font-medium">Rp {SEAT_PRICE.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between text-lg font-bold border-t pt-3">
                  <span>Total:</span>
                  <span className="text-blue-600">Rp {totalPrice.toLocaleString('id-ID')}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tanggal Booking:</span>
                  <span className="font-medium text-sm">{bookingDate}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Tipe Booking:</span>
                  <span className="font-medium capitalize">{booking.booking_type}</span>
                </div>
              </div>
            </div>

            {/* Instructions */}
            <div className="bg-blue-50 rounded-lg p-4">
              <h5 className="font-semibold text-blue-800 mb-2">Instruksi:</h5>
              <ul className="text-sm text-blue-700 space-y-1">
                <li>• Tunjukkan QR Code saat masuk studio</li>
                <li>• Datang 15 menit sebelum film dimulai</li>
                <li>• QR Code hanya bisa digunakan sekali</li>
              </ul>
            </div>
          </div>

          {/* QR Code */}
          <div className="flex flex-col items-center justify-center">
            <QRCode value={booking.qr_code} size={200} />
            <p className="text-sm text-gray-600 mt-4 text-center">
              Scan QR code ini untuk validasi tiket
            </p>
            <div className="mt-4 p-3 bg-yellow-50 rounded-lg border border-yellow-200">
              <p className="text-sm text-yellow-800 text-center">
                <strong>Perhatian:</strong> Jangan bagikan QR code ini kepada siapapun
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingSummary;