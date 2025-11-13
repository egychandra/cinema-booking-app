import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { RootState, AppDispatch } from '../../../store';
import { getStudios } from '../../../store/slices/cinemaSlice';
import MainLayout from '../../layouts/MainLayout/MainLayout';
import StudioCard from '../../features/StudioCard/StudioCard';
import Loader from '../../elements/Loader/Loader';

const Home: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { studios, isLoading, error } = useSelector((state: RootState) => state.cinema);
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    dispatch(getStudios());
  }, [dispatch]);

  return (
    <MainLayout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <section className="text-center mb-12">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              Selamat Datang di{' '}
              <span className="text-blue-600">Cinema Booking</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              Pesan tiket bioskop favorit Anda dengan mudah dan cepat. 
              Pilih studio, pilih kursi, dan dapatkan QR Code untuk masuk.
              Nikmati pengalaman menonton yang tak terlupakan!
            </p>
            
            {!isAuthenticated && (
              <div className="flex justify-center space-x-4">
                <Link to="/register">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                    Daftar Sekarang
                  </button>
                </Link>
                <Link to="/login">
                  <button className="border border-blue-600 text-blue-600 hover:bg-blue-50 px-8 py-3 rounded-lg font-semibold transition-colors">
                    Masuk
                  </button>
                </Link>
              </div>
            )}
          </div>
        </section>

        {/* Studios Section */}
        <section className="mb-16">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold text-gray-800">Pilih Studio</h2>
              <p className="text-gray-600 mt-2">
                Temukan studio terbaik untuk pengalaman menonton optimal
              </p>
            </div>
            {isAuthenticated && (
              <Link 
                to="/my-bookings" 
                className="text-blue-600 hover:text-blue-700 font-semibold flex items-center"
              >
                Lihat Booking Saya
                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-100 border border-red-400 text-red-700 rounded-lg text-center">
              {error}
            </div>
          )}

          {isLoading ? (
            <div className="flex justify-center items-center py-12">
              <Loader size="lg" />
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {studios.map((studio) => (
                <StudioCard key={studio.id} studio={studio} />
              ))}
            </div>
          )}
        </section>

        {/* Features Section */}
        <section className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-center text-gray-800 mb-12">
            Mengapa Memilih Cinema Booking?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎫</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Booking Online & Offline</h3>
              <p className="text-gray-600">
                Pesan tiket secara online kapan saja atau langsung di kasir bioskop
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📱</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">QR Code Instant</h3>
              <p className="text-gray-600">
                Dapatkan QR Code langsung setelah booking untuk akses cepat
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💺</span>
              </div>
              <h3 className="font-semibold text-lg mb-2">Pilih Kursi</h3>
              <p className="text-gray-600">
                Pilih kursi favorit Anda dengan tampilan yang mudah dipahami
              </p>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-8">Cara Booking</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
            {[
              { step: '1', title: 'Pilih Studio', desc: 'Pilih studio yang tersedia' },
              { step: '2', title: 'Pilih Kursi', desc: 'Pilih kursi yang diinginkan' },
              { step: '3', title: 'Konfirmasi', desc: 'Konfirmasi booking Anda' },
              { step: '4', title: 'Dapatkan QR', desc: 'Dapatkan QR Code untuk masuk' },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold text-lg mx-auto mb-3">
                  {item.step}
                </div>
                <h4 className="font-semibold text-gray-800 mb-2">{item.title}</h4>
                <p className="text-sm text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </MainLayout>
  );
};

export default Home;