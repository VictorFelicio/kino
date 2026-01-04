import useMovieDbApi from '@/hooks/useMovieDbApi';
import Container from '../template/Container';
import MovieList from './MovieList';
import { useEffect, useState } from 'react';

interface SimiliarMovieProps {
    idMovie: string;
}

export default function SimiliarMovie(props: SimiliarMovieProps) {
    const [movies, setMovies] = useState<Movie[]>([]);
    const { getSimilarMovies } = useMovieDbApi();

    useEffect(() => {
        getSimilarMovies(props.idMovie).then(setMovies);
    }, []);
    return (
        <Container className="my-16 bg-neutral-950 rounded-lg lg:pt-10">
            <MovieList
                movies={movies}
                title="Recomedações"
            />
        </Container>
    );
}
