import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { RootState, AppDispatch } from '../../../store';
import { getMyBookings } from '../../../store/slices/bookingSlice';
import MainLayout from '../../layouts/MainLayout/MainLayout';
import BookingSummary from '../../features/BookingSummary/BookingSummary';
import Loader from '../../elements/Loader/Loader';

const MyBookings: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { bookings, isLoading, error } = useSelector((state: RootState) => state.booking);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (isAuthenticated) {
      dispatch(getMyBookings());
    }
  }, [dispatch, isAuthenticated]);

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const activeBookings = bookings.filter(booking => booking.status === 'active');
  const usedBookings = bookings.filter(booking => booking.status === 'used');

  return (
    <MainLayout>
      <div className="max-w-6xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Booking Saya</h1>
          <p className="text-gray-600">
            Kelola dan lihat semua tiket yang telah Anda pesan
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg">
            {error}
          </div>
        )}

        {isLoading ? (
          <div className="flex justify-center items-center py-12">
            <Loader size="lg" />
          </div>
        ) : bookings.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">Belum Ada Booking</h3>
            <p className="text-gray-600 mb-6">Anda belum memiliki tiket yang dipesan.</p>
            <button 
              onClick={() => window.location.href = '/'}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-colors"
            >
              Pesan Tiket Sekarang
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Active Bookings */}
            {activeBookings.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Tiket Aktif</h2>
                <div className="space-y-6">
                  {activeBookings.map((booking) => (
                    <BookingSummary key={booking.id} booking={booking} />
                  ))}
                </div>
              </div>
            )}

            {/* Used Bookings */}
            {usedBookings.length > 0 && (
              <div>
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Riwayat Tiket</h2>
                <div className="space-y-6">
                  {usedBookings.map((booking) => (
                    <div key={booking.id} className="opacity-75">
                      <BookingSummary booking={booking} />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </MainLayout>
  );
};

export default MyBookings;