import { useState, useEffect } from 'react';
import { 
    Movie, 
    DashboardStats, 
    Schedule as ScheduleType, 
    Booking 
} from '@/types';
import { getAllMovies } from '@/assets/movies';

// Mock data - replace with actual API calls
const mockStats: DashboardStats = {
    totalRevenue: 125000,
    totalBookings: 2340,
    activeMovies: 12,
    totalCustomers: 5670,
    todayRevenue: 8500,
    todayBookings: 156,
    monthlyGrowth: {
        revenue: 12.5,
        bookings: 8.3,
        customers: 15.2
    }
};

const mockSchedules: ScheduleType[] = [
    {
        id: '1',
        movieId: 'avengers',
        cinemaId: 'cinema1',
        cinemaType: 'regulaer',
        movie: 'Avengers: Endgame',
        theater: 'Cinema 1',
        date: '2024-12-25',
        time: '14:30',
        capacity: 120,
        booked: 95,
        price: 45000,
        status: 'active',
        availableSeats: 25
    },
    {
        id: '2',
        movieId: 'mufasa',
        cinemaId: 'cinema2',
        cinemaType: 'premier',
        movie: 'Mufasa: The Lion King',
        theater: 'Cinema 2',
        date: '2024-12-25',
        time: '16:00',
        capacity: 100,
        booked: 67,
        price: 50000,
        status: 'active',
        availableSeats: 33
    }
];

const mockBookings: Booking[] = [
    {
        id: 'B001',
        movieId: 'avengers',
        cinemaId: 'cinema1',
        cinemaTypeId: 'standard',
        showTimeId: '1',
        selectedSeats: ['A1', 'A2'],
        totalPrice: 90000,
        bookingDate: '2024-12-25',
        customerInfo: {
            name: 'John Doe',
            email: 'john.doe@email.com',
            phone: '+62812345678'
        },
        customer: {
            name: 'John Doe',
            email: 'john.doe@email.com',
            phone: '+62812345678'
        },
        movie: 'Avengers: Endgame',
        theater: 'Cinema 1',
        date: '2024-12-25',
        time: '14:30',
        seats: ['A1', 'A2'],
        totalAmount: 90000,
        paymentStatus: 'paid',
        bookingStatus: 'confirmed',
        createdAt: '2024-12-20T10:30:00Z'
    }
];

export const useDashboardData = () => {
    const [stats, setStats] = useState<DashboardStats>(mockStats);
    const [movies, setMovies] = useState<Movie[]>([]);
    const [schedules, setSchedules] = useState<ScheduleType[]>([]);
    const [bookings, setBookings] = useState<Booking[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

  // Convert MovieAsset to Movie format
    const convertToMovieFormat = (movieAssets: any[]): Movie[] => {
        return movieAssets.map(asset => ({
            ...asset,
            status: 'active' as const,
            description: `${asset.title} - A great movie in ${asset.genre.join(', ')} genre`,
            releaseDate: '2024-12-20',
            director: 'Director Name',
            cast: ['Actor 1', 'Actor 2'],
            createdAt: '2024-01-15',
            updatedAt: '2024-01-15'
        }));
    };

    const fetchData = async () => {
        try {
        
    
      // Get movies from existing data
        const movieAssets = getAllMovies();
        const moviesData = convertToMovieFormat(movieAssets);
        setMovies(moviesData);

      // In real app, fetch from API:
      // const [statsRes, moviesRes, schedulesRes, bookingsRes] = await Promise.all([
      //   fetch('/api/dashboard/stats'),
      //   fetch('/api/movies'),
      //   fetch('/api/schedules'),
      //   fetch('/api/bookings')
      // ]);
    
        setError(null);
        } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data');
        } finally {
        setLoading(false);
        }
    };

    const refreshData = () => {
        fetchData();
    };

    const updateMovieStatus = async (movieId: string, status: 'active' | 'inactive') => {
        try {
        // In real app: await fetch(`/api/movies/${movieId}`, { method: 'PATCH', body: JSON.stringify({ status }) })
            setMovies(prev => prev.map(movie => 
            movie.id === movieId ? { ...movie, status } : movie
        ));
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to update movie status');
        }
    };

    const deleteMovie = async (movieId: string) => {
        try {
        // In real app: await fetch(`/api/movies/${movieId}`, { method: 'DELETE' })
        setMovies(prev => prev.filter(movie => movie.id !== movieId));
        } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to delete movie');
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    return {
        stats,
        movies,
        schedules,
        bookings,
        loading,
        error,
        refreshData,
        updateMovieStatus,
        deleteMovie
    };
};