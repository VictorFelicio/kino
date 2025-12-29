'use client';
import MovieCardHighlight from '@/components/Movie/MovieCardHighlight';
import MovieList from '@/components/Movie/MovieList';
import Carousel from '@/components/template/Carousel';
import Wrap from '@/components/template/Wrap';
import useMovieDbApi from '@/hooks/useMovieDbApi';
import { useEffect, useState } from 'react';

export default function Catalog() {
    const { getMoviesLauch } = useMovieDbApi();
    const [movies, setMovies] = useState<Movie[]>([]);

    useEffect(() => {
        getMoviesLauch().then(setMovies);
    }, []);

    return (
        <Wrap>
            <Carousel automaticSlide>
                {movies.map((movie) => {
                    return (
                        <MovieCardHighlight
                            key={movie.id}
                            movie={movie}
                        />
                    );
                })}
            </Carousel>
            <MovieList
                movies={movies}
                title="Últimos lançamentos"
            />
        </Wrap>
    );
}
