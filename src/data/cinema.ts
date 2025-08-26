import { CinemaType, ShowTime, Cinema } from '../types';

const cinemaTypes: CinemaType[] = [
    {
        id: 'Reguler',
        name: 'Reguler',
        price: 45000,
        totalSeats: 120,
        rows: 10, // A-J
        seatsPerRow: 12
    },
    {
        id: 'IMAX',
        name: 'IMAX',
        price: 65000,
        totalSeats: 80,
        rows: 8, // A-H
        seatsPerRow: 10
    },
    {
        id: 'Premier',
        name: 'Premier',
        price: 85000,
        totalSeats: 32,
        rows: 6, // A-F
        seatsPerRow: 6
    }
];

const createShowtimes = (times: string[], cinemaType: CinemaType): ShowTime[] => {
    return times.map((time) => ({
        id: `${cinemaType.id}-${time}`, 
        time,
        cinemaType: cinemaType.id,
        availableSeats: cinemaType.totalSeats
    }));
};

const showtimes: ShowTime[] = [
    ...createShowtimes(['10:00', '13:00', '16:00', '19:00', '22:00'], cinemaTypes[0]), // Reguler
    ...createShowtimes(['11:00', '14:00', '17:00', '20:00'], cinemaTypes[1]),          // IMAX
    ...createShowtimes(['12:00', '15:00', '18:00', '21:00'], cinemaTypes[2]),          // Premier
];

const cinemas: Cinema[] = [
    {
        id: 'cinema-1',
        name: 'CinemaXX Padang',
        location: 'Plaza Andalas',
        cinemaTypes
    },
    {
        id: 'cinema-2',
        name: 'Cineklex Padang',
        location: 'BASKO Mall',
        cinemaTypes
    }
];

const getCinemaTypeById = (id: string): CinemaType | undefined => {
    return cinemaTypes.find(type => type.id === id);
};

const getShowtimesByCinemaType = (cinemaTypeId: string): ShowTime[] => {
    return showtimes.filter(showtime => showtime.cinemaType === cinemaTypeId);
};

export { 
    cinemaTypes, 
    showtimes, 
    cinemas, 
    getCinemaTypeById, 
    getShowtimesByCinemaType 
};
