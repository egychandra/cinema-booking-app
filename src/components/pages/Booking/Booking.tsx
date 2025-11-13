import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { RootState, AppDispatch } from '../../../store';
import { getStudioSeats } from '../../../store/slices/cinemaSlice';
import { createBooking, clearError } from '../../../store/slices/bookingSlice';
import MainLayout from '../../layouts/MainLayout/MainLayout';
import SeatSelector from '../../blocks/SeatSelector/SeatSelector';
import Button from '../../elements/Button/Button';
import QRCode from '../../elements/QRCode/QRCode';
import Loader from '../../elements/Loader/Loader';
import { STUDIO_NAMES, SEAT_PRICE } from '../../../utils/constants';

const Booking: React.FC = () => {
  const { studioId } = useParams<{ studioId: string }>();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  
  const { seats, isLoading: cinemaLoading, error: cinemaError } = useSelector((state: RootState) => state.cinema);
  const { currentBooking, isLoading: bookingLoading, error: bookingError } = useSelector((state: RootState) => state.booking);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);
  const [showQRCode, setShowQRCode] = useState(false);

  const studioName = studioId ? STUDIO_NAMES[parseInt(studioId)] || `Studio ${studioId}` : '';

  useEffect(() => {
    if (studioId) {
      dispatch(getStudioSeats(parseInt(studioId)));
    }
  }, [studioId, dispatch]);

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { state: { from: `/booking/${studioId}` } });
    }
  }, [isAuthenticated, navigate, studioId]);

  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const handleSeatSelect = (seatId: number) => {
    setSelectedSeats(prev => {
      if (prev.includes(seatId)) {
        return prev.filter(id => id !== seatId);
      } else {
        return [...prev, seatId];
      }
    });
  };

  const handleBooking = async () => {
    if (selectedSeats.length === 0) return;

    try {
      await dispatch(createBooking({
        studioId: parseInt(studioId!),
        seatIds: selectedSeats,
      })).unwrap();
      
      setShowQRCode(true);
    } catch (error) {
      console.error('Booking failed:', error);
    }
  };

  const totalPrice = selectedSeats.length * SEAT_PRICE;

  if (showQRCode && currentBooking) {
    return (
      <MainLayout>
        <div className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-xl shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-gray-800 mb-2">Booking Berhasil!</h2>
              <p className="text-gray-600">Tiket Anda telah dipesan dan QR Code telah dibuat</p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-gray-800 mb-4">Detail Booking</h3>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Kode Booking:</span>
                    <span className="font-mono font-semibold">{currentBooking.booking_code}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Studio:</span>
                    <span className="font-semibold">{studioName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Jumlah Kursi:</span>
                    <span className="font-semibold">{selectedSeats.length} kursi</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Pembayaran:</span>
                    <span className="font-semibold text-blue-600">Rp {totalPrice.toLocaleString('id-ID')}</span>
                  </div>
                </div>
                
                <div className="bg-blue-50 rounded-lg p-4 mt-6">
                  <h4 className="font-semibold text-blue-800 mb-2">Instruksi:</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Simpan QR Code ini dengan aman</li>
                    <li>• Tunjukkan QR Code saat masuk studio</li>
                    <li>• Datang 15 menit sebelum film dimulai</li>
                    <li>• QR Code hanya bisa digunakan sekali</li>
                  </ul>
                </div>
              </div>
              
              <div className="flex flex-col items-center justify-center">
                <QRCode value={currentBooking.qr_code} size={220} />
                <p className="text-sm text-gray-600 mt-4 text-center">
                  Scan QR code ini di pintu masuk studio
                </p>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                variant="outline" 
                onClick={() => navigate('/my-bookings')}
                className="flex-1 sm:flex-none"
              >
                Lihat Semua Booking
              </Button>
              <Button 
                onClick={() => navigate('/')}
                className="flex-1 sm:flex-none"
              >
                Booking Lagi
              </Button>
            </div>
          </div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Booking Tiket</h1>
          <p className="text-gray-600">
            Studio: <span className="font-semibold text-blue-600">{studioName}</span>
          </p>
        </div>

        {bookingError && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {bookingError}
          </div>
        )}

        {cinemaError && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {cinemaError}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Seat Selection */}
          <div>
            {cinemaLoading ? (
              <div className="bg-white rounded-lg shadow-lg p-8 flex justify-center items-center h-64">
                <Loader size="lg" />
              </div>
            ) : (
              <SeatSelector
                seats={seats}
                selectedSeats={selectedSeats}
                onSeatSelect={handleSeatSelect}
                isLoading={cinemaLoading}
              />
            )}
          </div>

          {/* Booking Summary */}
          <div className="bg-white rounded-lg shadow-lg p-6 h-fit sticky top-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Ringkasan Booking</h2>
            
            <div className="space-y-4 mb-6">
              <div className="flex justify-between">
                <span className="text-gray-600">Studio:</span>
                <span className="font-semibold">{studioName}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Jumlah Kursi:</span>
                <span className="font-semibold">{selectedSeats.length}</span>
              </div>
              
              <div className="flex justify-between">
                <span className="text-gray-600">Harga per Kursi:</span>
                <span className="font-semibold">Rp {SEAT_PRICE.toLocaleString('id-ID')}</span>
              </div>
              
              <hr className="my-4" />
              
              <div className="flex justify-between text-lg font-bold">
                <span>Total:</span>
                <span className="text-blue-600">Rp {totalPrice.toLocaleString('id-ID')}</span>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              disabled={selectedSeats.length === 0 || bookingLoading}
              loading={bookingLoading}
              onClick={handleBooking}
              className="w-full"
            >
              Konfirmasi Booking
            </Button>

            {selectedSeats.length > 0 && (
              <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                <p className="text-blue-800 font-medium text-center">
                  <strong>{selectedSeats.length} kursi</strong> dipilih
                </p>
                <p className="text-blue-700 text-sm text-center mt-1">
                  Total: Rp {totalPrice.toLocaleString('id-ID')}
                </p>
              </div>
            )}

            {/* Information */}
            <div className="mt-6 p-4 bg-gray-50 rounded-lg">
              <h4 className="font-semibold text-gray-800 mb-2">Informasi Penting:</h4>
              <ul className="text-sm text-gray-600 space-y-1">
                <li>• Kursi yang dipilih akan langsung terkunci</li>
                <li>• Booking tidak dapat dibatalkan</li>
                <li>• Tunjukkan QR Code di pintu masuk</li>
                <li>• Datang tepat waktu</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
};

export default Booking;