'use client'

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import BackButton from '@/components/button/BackButton';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { getMovieById, showtimesService, cinemasService } from '@/services/apiService';

const BookingPage = () => {
  const params = useParams();
  const router = useRouter();
  const movieId = params?.movieId as string;
  
  // Backend data states
  const [movie, setMovie] = useState<any | null>(null);
  const [cinemas, setCinemas] = useState<any[]>([]);
  const [showtimes, setShowtimes] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // UI states
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedShowtime, setSelectedShowtime] = useState<{
    id: string;
    time: string;
    cinemaId: string;
    cinemaName: string;
    cinemaLocation: string;
    cinemaType: string;
    price: number;
  } | null>(null);

  const getNextDates = (count = 3) => {
    const dates = [];
    const today = new Date();
    for (let i = 0; i < count; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      dates.push(date);
    }
    return dates;
  };

  const dateOptions = getNextDates();

  useEffect(() => {
    if (!movieId) {
      console.error('No movieId found in URL');
      return;
    }
    loadData();
  }, [movieId]);

  const loadData = async () => {
    try {
      setLoading(true);
      setError('');

      // Load movie detail dari backend
      const movieData = await getMovieById(movieId);
      const movieResult = movieData.data || movieData;
      setMovie(movieResult);

      // Load cinemas dari backend
      const cinemasData = await cinemasService.getAll();
      const cinemasResult = cinemasData.data || cinemasData;
      setCinemas(cinemasResult);

      // Load showtimes untuk movie ini
      const showtimesData = await showtimesService.getByMovie(parseInt(movieId));
      const showtimesResult = showtimesData.data || showtimesData;
      setShowtimes(showtimesResult);

      // Set default date
      const todayISO = new Date().toISOString().split('T')[0];
      setSelectedDate(todayISO);

    } catch (err: any) {
      console.error('Error loading data:', err);
      setError(err.message || 'Failed to load data');
    } finally {
      setLoading(false);
    }
  };

  const handleShowtimeClick = (showtime: any) => {
    // Cari cinema berdasarkan showtime
    const cinema = cinemas.find(c => c.id === showtime.cinema_id);
    if (!cinema) return;

    setSelectedShowtime({
      id: showtime.id.toString(),
      time: showtime.time,
      cinemaId: cinema.id.toString(),
      cinemaName: cinema.name,
      cinemaLocation: cinema.location,
      cinemaType: showtime.cinema_type || 'Regular', // Sesuaikan dengan struktur backend
      price: showtime.price
    });
  };

  const handleConfirmBooking = () => {
    if (!movie || !selectedShowtime) return;

    const params = new URLSearchParams({
      movie: movie.title,
      cinema: selectedShowtime.cinemaName,
      location: selectedShowtime.cinemaLocation,
      time: selectedShowtime.time,
      type: selectedShowtime.cinemaType,
      date: selectedDate,
      showtimeId: selectedShowtime.id,
      price: selectedShowtime.price.toString()
    });

    router.push(`/booking/${movieId}/seats?${params.toString()}`);
  };

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-500 mx-auto mb-4"></div>
        <p className="text-white">Loading booking page...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Error Loading Data</h2>
        <p className="mb-4">{error}</p>
        <button 
          onClick={loadData}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
        >
          Retry
        </button>
      </div>
    </div>
  );

  if (!movie) return (
    <div className="min-h-screen flex items-center justify-center bg-black">
      <div className="text-center text-white">
        <h2 className="text-2xl font-bold mb-4">Movie Not Found</h2>
        <button onClick={() => router.push('/movies')} className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
          Back to Movies
        </button>
      </div>
    </div>
  );

  return (
    <>
      <Navbar />
      <BackButton />
      <div className="max-w-4xl mx-auto py-8 px-4">
        {/* Movie Detail */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <img
            src={movie.poster || '/default-poster.jpg'}
            alt={movie.title}
            className="w-32 md:w-52 h-auto rounded shadow-lg"
          />
          <div>
            <h1 className="mt-8 text-3xl font-semibold text-stone-300">{movie.title}</h1>
            <br />
            <p className="text-xl font-medium text-stone-300"><strong>Rating:</strong> {movie.rating}</p>
            <p className="text-xl font-medium text-stone-300"><strong>Duration:</strong> {movie.duration} minutes</p>
            <p className="text-xl font-medium text-stone-300"><strong>Genre:</strong> {Array.isArray(movie.genre) ? movie.genre.join(', ') : movie.genre}</p>
          </div>
        </div>

        {/* Booking Section */}
        <div className="mt-16">
          <div className="flex items-center justify-center space-x-2 mb-6">
            {dateOptions.map((date, index) => {
              const iso = date.toISOString().split('T')[0];
              const label = date.toLocaleDateString('en-US', {
                weekday: 'long',
                day: '2-digit',
                month: 'short',
              });

              const isToday = index === 0;
              const isSelected = selectedDate === iso;

              return (
                <button
                  key={iso}
                  onClick={() => setSelectedDate(iso)}
                  className={`px-4 py-2 font-semibold border 
                    ${isSelected ? 'bg-stone-400 text-stone-600' : 'bg-gray-300 text-stone-700'}
                    hover:bg-stone-500 hover:text-stone-300
                  `}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <h2 className="text-lg font-semibold mb-2">Choose your Cinema & Showtime</h2>
          
          {/* Loading atau Error untuk showtimes */}
          {showtimes.length === 0 ? (
            <div className="text-center py-8">
              <p className="text-stone-400">No showtimes available for this movie on selected date.</p>
            </div>
          ) : (
            <div className="space-y-8">
              {cinemas.map((cinema) => {
                // Filter showtimes untuk cinema ini dan tanggal yang dipilih
                const cinemaShowtimes = showtimes.filter(st => 
                  st.cinema_id === cinema.id && 
                  (st.date === selectedDate || !st.date) // Handle jika backend tidak punya field date
                );

                if (cinemaShowtimes.length === 0) return null;

                return (
                  <div key={cinema.id} className="mt-8 border-b pb-4">
                    <h3 className="text-xl font-bold mb-1">{cinema.name}</h3>
                    <p className="text-stone-500 text-lg font-semibold mb-3">{cinema.location}</p>

                    <div className="mb-4">
                      <div className="flex flex-wrap gap-2">
                        {cinemaShowtimes.map((showtime) => {
                          const isSelected = selectedShowtime?.id === showtime.id.toString();
                          
                          return (
                            <button
                              key={showtime.id}
                              onClick={() => handleShowtimeClick(showtime)}
                              className={`px-3 py-1 border text-md transition-colors duration-200 ${
                                isSelected 
                                  ? 'bg-stone-300 text-stone-800 border-stone-400' 
                                  : 'text-stone-300 hover:bg-stone-300 hover:text-stone-800'
                              }`}
                            >
                              {showtime.time}
                              <span className="ml-2 text-sm">
                                Rp{showtime.price?.toLocaleString('id-ID') || '0'}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {selectedShowtime && (
          <div className="mt-8 mb-16 flex justify-center">
            <button
              onClick={handleConfirmBooking}
              className="px-8 py-3 bg-stone-200 text-stone-600 font-medium hover:bg-stone-500 hover:text-stone-100 transition-colors duration-200 shadow-lg"
            >
              Proceed to Seat Selection
            </button>
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default BookingPage;