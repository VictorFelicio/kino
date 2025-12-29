'use client';
import Wrap from '@/components/template/Wrap';
import useMovieDbApi from '@/hooks/useMovieDbApi';
import { useEffect, useState } from 'react';

export default function Catalog() {
    const { getMoviesLauch } = useMovieDbApi();
    const [movies, setMovies] = useState<Movie[]>([]);

    useEffect(() => {
        getMoviesLauch().then(setMovies);
    }, []);
    return <Wrap>{JSON.stringify(movies)}</Wrap>;
}
