'use client'

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/layout/Navbar';
import MovieSlider from '@/components/movies/MovieSlider';
import JoinSection from '@/components/section/JoinSection';
import ComingSoonSlider from '@/components/movies/ComingSoonSlider';
import { comingSoonMovies } from '@/assets/movies';
import { moviesService } from '@/services/apiService';
import Footer from '@/components/layout/Footer';
import BackButton from '@/components/button/BackButton';
import { MovieAsset } from '@/types';
import { Skeleton } from '@/components/ui/skeleton';
import MovieGridSkeleton from '@/components/movies/MovieGridSkeleton';
import { AlertCircle, RefreshCcw } from 'lucide-react';

export default function MoviesPage() {
    const [ movies, setMovies ] = useState<MovieAsset[]>([]);
    const [ loading, setLoading ] = useState(true);
    const [ error, setError ] = useState('');

    useEffect(() => {
        loadMovies();
    }, []);

    const loadMovies = async () => {
        try {
            setLoading(true);
            const data = await moviesService.getAll();

            const transformedMovies = data.map((movie: any) => ({
                id: movie.id.toString(), 
                title: movie.title,
                poster: movie.poster || '/default-poster.jpg', 
                rating: movie.rating,
                genre: movie.genre,
                duration: movie.duration,
            }));

            setMovies(transformedMovies);;
        } catch (err: any) {
            setError(err.message);
            console.error('Error loading movies:', err);
        } finally {
            setLoading(false);
        }
    };

    const handleBookTicket = (movieId: string) => {
        console.log(`Booking ticket for movie ID: ${movieId}`);
    };

    if (loading) {
        return (
            <div className="flex flex-col min-h-screen">
                <Navbar />
                <main className="flex-1 p-4">
                    <BackButton />
                    
                    {/* MovieSlider skeleton */}
                    <div className="space-y-4 mb-8">
                        <div className="space-y-2">
                            <Skeleton className="h-8 w-64" /> {/* Title */}
                            <Skeleton className="h-4 w-48" /> {/* Subtitle */}
                        </div>
                        
                        {/* skeleton slider cards */}
                        <div className="flex gap-4 overflow-hidden">
                            {Array.from({ length: 4 }).map((_, index) => (
                                <div key={index} className="flex-shrink-0">
                                    <Skeleton className="w-[280px] h-[200px] rounded-lg" />
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    {/* JoinSection skeleton */}
                    <div className="mb-8">
                        <Skeleton className="w-full h-32 rounded-lg" />
                    </div>
                    
                    {/* ComingSoon skeleton */}
                    <MovieGridSkeleton count={6} />
                </main>
                <Footer />
            </div>
        )
    }

    return (
        <div className="flex flex-col min-h-screen">
            <Navbar />
            <main className="flex-1 p-4">
                <BackButton />
                <MovieSlider movies={movies} onBookTicket={handleBookTicket} />
                <JoinSection />
                <ComingSoonSlider movies={Object.values(comingSoonMovies)} />
            </main>
            <Footer />
        </div>
    );
}
