'use client';
import useMovieDbApi from '@/hooks/useMovieDbApi';
import { useEffect } from 'react';

export default function Catalog() {
    const { getMoviesLauch } = useMovieDbApi();

    useEffect(() => {
        getMoviesLauch().then(console.log);
    }, []);
    return <div className="text-6xl font-bold text-white">catalogo de Filmes</div>;
}
