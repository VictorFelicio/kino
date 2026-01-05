import useMovieDbApi from '@/hooks/useMovieDbApi';
import Container from '../template/Container';

import { useEffect, useState } from 'react';
import MovieList from '../Movie/MovieList';

interface ActorSimiliarMovieProps {
    idActor: string;
}

export default function ActorSimiliarMovie(props: ActorSimiliarMovieProps) {
    const [movies, setMovies] = useState<Movie[]>([]);
    const { getActorSimilarMovies } = useMovieDbApi();

    useEffect(() => {
        getActorSimilarMovies(props.idActor).then(setMovies);
    }, []);
    return (
        <Container className="">
            <MovieList
                movies={movies}
                title="Outras Participações"
            />
        </Container>
    );
}
