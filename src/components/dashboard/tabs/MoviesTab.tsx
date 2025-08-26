'use client'

import { Movie } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface MoviesTabProps {
    movies: Movie[];
    updateMovieStatus: (id: string, status: "active" | "inactive") => void;
    deleteMovie: (id: string) => void;
}

export default function MoviesTab({ movies, updateMovieStatus, deleteMovie }: MoviesTabProps) {
    const [formOpen, setFormOpen] = useState(false);
    const [newMovie, setNewMovie] = useState<Movie>({
        id: "",
        title: "",
        poster: "",
        genre: [],
        duration: 0,
        rating: "",
        status: "active",
    });

    const handleCreate = () => {
        if (!newMovie.title) return;
        newMovie.id = Date.now().toString();
        console.warn("TODO: implement addMovie in parent hook");
        setFormOpen(false);
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-lg font-semibold">Movies</h2>
                <Button onClick={() => setFormOpen(!formOpen)}>+ Add Movie</Button>
            </div>

            {formOpen && (
                <Card>
                <CardContent className="p-4 space-y-2">
                    <input
                        className="border p-2 w-full rounded"
                        placeholder="Title"
                        value={newMovie.title}
                        onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                    />
                    <input
                        className="border p-2 w-full rounded"
                        placeholder="Rating"
                        value={newMovie.rating}
                        onChange={(e) => setNewMovie({ ...newMovie, rating: e.target.value })}
                    />
                    <input
                        className="border p-2 w-full rounded"
                        placeholder="Duration (minutes)"
                        type="number"
                        value={newMovie.duration}
                        onChange={(e) => setNewMovie({ ...newMovie, duration: parseInt(e.target.value) })}
                    />
                    <Button onClick={handleCreate}>Save</Button>
                </CardContent>
                </Card>
            )}

            <div className="grid gap-4">
                {movies.map((movie) => (
                    <Card key={movie.id}>
                        <CardContent className="p-4 flex justify-between items-center">
                        <div>
                            <h3 className="font-semibold">{movie.title}</h3>
                            <p className="text-sm text-gray-500">{movie.genre.join(", ")}</p>
                        </div>
                        <div className="flex gap-2">
                            <Button
                                variant="outline"
                                onClick={() =>
                                    updateMovieStatus(movie.id, movie.status === "active" ? "inactive" : "active")
                                }
                            >
                                {movie.status === "active" ? "Deactivate" : "Activate"}
                            </Button>
                            <Button variant="destructive" onClick={() => deleteMovie(movie.id)}>
                                Delete
                            </Button>
                        </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
}
