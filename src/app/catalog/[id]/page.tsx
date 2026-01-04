'use client';

import Cast from '@/components/Movie/Cast';
import MovieDetailsCard from '@/components/Movie/MovieDetailsCard';
import SimiliarMovie from '@/components/Movie/SimiliarMovie';
import Wrap from '@/components/template/Wrap';
import useMovieDbApi from '@/hooks/useMovieDbApi';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Movie() {
    const { id } = useParams();
    const [movieDetails, setMovieDetails] = useState<MovieDetails | null>(null);
    const { getMovieDetails } = useMovieDbApi();

    useEffect(() => {
        getMovieDetails(id as string).then(setMovieDetails);
    }, []);
    return (
        <Wrap>
            {movieDetails && <MovieDetailsCard movie={movieDetails} />}
            <Wrap>{movieDetails?.actors && <Cast cast={movieDetails.actors} />}</Wrap>
            <SimiliarMovie idMovie={id as string} />
        </Wrap>
    );
}
