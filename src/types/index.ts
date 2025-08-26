export interface MovieAsset {
    id: string;
    title: string;
    poster: any; // Using 'any' to accommodate different image formats
    genre: string[];
    duration?: number;
    rating?: string;
}

export interface MovieAssets {
    [key: string]: MovieAsset;
}

export interface CinemaType {
    id: string;
    name: string;
    price: number;
    totalSeats: number;
    rows: number;
    seatsPerRow: number;
}

export interface ShowTime {
    id: string;
    time: string;
    cinemaType: string;
    availableSeats: number;
}

export interface Seat {
    id: string;
    row: string;
    number: number;
    isAvailable: boolean;
    isSelected: boolean;
    // type: 'regular' | 'premium' | 'vip';
}

export interface Cinema {
    id: string;
    name: string;
    location: string;
    cinemaTypes: CinemaType[];
}

export interface MovieShowTime {
    id: string;
    time: string;
    cinemaType: string;
    movieId: string;
    cinemaId: string;
    availableSeats: number;
    date: string;
}

export interface BookingData {
    movieId: string;
    cinemaId: string;
    cinemaTypeId: string;
    showTimeId: string;
    selectedSeats: string[];
    totalPrice: number;
    bookingDate: string;
    customerInfo: {
        name: string;
        email: string;
        phone: string;
    };
}

export interface Movie extends MovieAsset {
    status: 'active' | 'inactive';
    description?: string;
    releaseDate?: string;
    director?: string;
    cast?: string[];
    createdAt?: string;
    updatedAt?: string;
    // Convert duration to required field for admin
    duration: number; 
    rating: string; 
}

export interface Theater extends Cinema {
    status: 'active' | 'maintenance' | 'closed';
    amenities: string[];
}

export interface Schedule extends MovieShowTime {
    movie: string; 
    theater: string; 
    capacity: number; 
    booked: number; 
    price: number; 
    status: 'active' | 'inactive' | 'cancelled' | 'completed';
}

// Booking interface for admin 
export interface Booking extends BookingData {
    id: string;
    customer: {
        name: string;
        email: string;
        phone: string;
    };
    movie: string; 
    theater: string; 
    date: string;
    time: string;
    seats: string[]; 
    totalAmount: number; 
    paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
    bookingStatus: 'confirmed' | 'pending' | 'cancelled';
    createdAt: string;
}

// Customer interface
export interface Customer {
    id: string;
    name: string;
    email: string;
    phone: string;
    dateOfBirth?: string;
    totalBookings: number;
    totalSpent: number;
    status: 'active' | 'inactive' | 'banned';
    createdAt: string;
}

// Dashboard Stats interface
export interface DashboardStats {
    totalRevenue: number;
    totalBookings: number;
    activeMovies: number;
    totalCustomers: number;
    todayRevenue: number;
    todayBookings: number;
    monthlyGrowth: {
        revenue: number;
        bookings: number;
        customers: number;
    };
}

// UI Component interfaces
export interface SidebarItem {
    id: string;
    label: string;
    icon: any; 
}

export interface Stats {
    title: string;
    value: string;
    change: string;
    icon: any; 
    color: string;
    bgColor: string;
}

// Form interfaces for admin operations
export interface MovieFormData {
    id?: string;
    title: string;
    poster: any;
    genre: string[];
    duration: number;
    rating: string;
    status: 'active' | 'inactive';
    description?: string;
    releaseDate?: string;
    director?: string;
    cast?: string[];
}

export interface ScheduleFormData {
    id?: string;
    movieId: string;
    cinemaId: string;
    cinemaTypeId: string;
    date: string;
    time: string;
    price: number;
    status?: 'active' | 'cancelled' | 'completed';
}

// API Response interfaces
export interface ApiResponse<T> {
    data: T;
    message: string;
    success: boolean;
}

export interface PaginatedResponse<T> {
    data: T[];
    total: number;
    page: number;
    limit: number;
    totalPages: number;
}

// Filter and Search interfaces
export interface MovieFilters {
    genre?: string;
    status?: string;
    search?: string;
}

export interface ScheduleFilters {
    movieId?: string;
    cinemaId?: string;
    date?: string;
    status?: string;
    search?: string;
}

export interface BookingFilters {
    status?: string;
    date?: string;
    movieId?: string;
    cinemaId?: string;
    search?: string;
    page?: number;
    limit?: number;
}

// Chart data interfaces
export interface RevenueData {
    name: string;
    revenue: number;
    bookings?: number;
}

export interface GenreData {
    name: string;
    value: number;
    color: string;
}

export interface TopMovieData {
    title: string;
    bookings: number;
    revenue: string;
}

export interface TodayShowtimeData {
    movie: string;
    time: string;
    theater: string;
    available: number;
}

// Utility types
export type MovieStatus = 'active' | 'inactive';
export type BookingStatus = 'confirmed' | 'pending' | 'cancelled';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type TheaterStatus = 'active' | 'maintenance' | 'closed';
export type SeatType = 'regular' | 'premium' | 'vip';

export type {
    MovieAsset as OriginalMovieAsset,
    MovieAssets as OriginalMovieAssets,
    CinemaType as OriginalCinemaType,
    ShowTime as OriginalShowTime,
    Seat as OriginalSeat,
    Cinema as OriginalCinema,
    MovieShowTime as OriginalMovieShowTime,
    BookingData as OriginalBookingData
};
