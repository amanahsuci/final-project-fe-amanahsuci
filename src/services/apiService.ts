import { api } from '@/lib/api';

export const usersService = {
    getAll: async () => {
        const response = await api.get('/users');
        return response.data;
    },
    
    getById: async (id: number) => {
        const response = await api.get(`/users/${id}`);
        return response.data;
    },
    
    create: async (userData: any) => {
        const response = await api.post('/users', userData);
        return response.data;
    },
    
    update: async (id: number, userData: any) => {
        const response = await api.put(`/users/${id}`, userData);
        return response.data;
    },
    
    delete: async (id: number) => {
        await api.delete(`/users/${id}`);
    }
};

export const moviesService = {
    getAll: async () => {
        const response = await api.get('/movies');
        return response.data.data;
    },
    
    getById: async (id: number) => {
        const response = await api.get(`/movies/${id}`);
        return response.data;
    },
    
    create: async (movieData: any) => {
        const response = await api.post('/movies', movieData);
        return response.data;
    },
    
    update: async (id: number, movieData: any) => {
        const response = await api.put(`/movies/${id}`, movieData); 
        return response.data;
    },
    
    delete: async (id: number) => {
        await api.delete(`/movies/${id}`);
    }
};

export const getAllMovies = async () => {
    try {
        const res = await api.get("/movies"); 
        return res.data;
    } catch (error) {
        console.error("❌ getAllMovies Error:", error);
        throw error;
    }
};

export const getMovieById = async (id: string) => {
    try {
        const res = await api.get(`/movies/${id}`);
        return res.data;
    } catch (error) {
        console.error("❌ getMovieById Error:", error);
        throw error;
    }
};

export const cinemasService = {
    getAll: async () => {
        const response = await api.get('/cinemas');
        return response.data;
    },
    
    getById: async (id: number) => {
        const response = await api.get(`/cinemas/${id}`);
        return response.data;
    },
    
    create: async (cinemaData: any) => {
        const response = await api.post('/cinemas', cinemaData);
        return response.data;
    }
    };

    export const bookingsService = {
    getAll: async () => {
        const response = await api.get('/bookings');
        return response.data;
    },
    
    getById: async (id: number) => {
        const response = await api.get(`/bookings/${id}`);
        return response.data;
    },
    
    create: async (bookingData: any) => {
        const response = await api.post('/bookings', bookingData);
        return response.data;
    },
    
    getUserBookings: async (userId: number) => {
        const response = await api.get(`/users/${userId}/bookings`);
        return response.data;
    }
};

export const showtimesService = {
    getAll: async () => {
        const response = await api.get('/showtimes');
        return response.data;
    },
    
    getByMovie: async (movieId: number) => {
        const response = await api.get(`/movies/${movieId}/showtimes`);
        return response.data;
    },
    
    getByCinema: async (cinemaId: number) => {
        const response = await api.get(`/cinemas/${cinemaId}/showtimes`);
        return response.data;
    }
};