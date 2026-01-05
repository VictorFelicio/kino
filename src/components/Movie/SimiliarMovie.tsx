import useMovieDbApi from '@/hooks/useMovieDbApi';
import Container from '../template/Container';
import MovieList from './MovieList';

interface SimiliarMovieProps {
    idMovie: string;
}

export default async function SimiliarMovie(props: SimiliarMovieProps) {
    const { getSimilarMovies } = useMovieDbApi();

    const movies: Movie[] = await getSimilarMovies(String(props.idMovie));
    return (
        <Container className="my-16 bg-neutral-950 rounded-lg lg:pt-10">
            <MovieList
                movies={movies}
                title="Recomedações"
            />
        </Container>
    );
}
