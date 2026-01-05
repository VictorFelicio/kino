import useMovieDbApi from '@/hooks/useMovieDbApi';
import Container from '../template/Container';
import MovieList from '../Movie/MovieList';

interface ActorSimiliarMovieProps {
    idActor: string;
}

export default async function ActorSimiliarMovie(props: ActorSimiliarMovieProps) {
    const { getActorSimilarMovies } = useMovieDbApi();
    const movies: Movie[] = await getActorSimilarMovies(props.idActor);

    return (
        <Container className="">
            <MovieList
                movies={movies}
                title="Outras Participações"
            />
        </Container>
    );
}
