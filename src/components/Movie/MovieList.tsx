import Container from '../template/Container';
import Grid from '../template/Grid';
import Title from '../template/Title';
import MovieCard from './MovieCard';

interface MovieListProps {
    movies: Movie[];
    className?: string;
    title: string;
    isSmallTitle?: boolean;
}
export default function MovieList(props: MovieListProps) {
    return (
        <Container className={props.className}>
            <Title
                className="pl-2"
                aling="center"
                text={props.title}
                small={props.isSmallTitle}
            />
            <Grid className="md:grid-cols-2 lg:grid-cols-3 py-5">
                {props.movies.map((movie) => {
                    return (
                        <MovieCard
                            movie={movie}
                            key={movie.id}
                        />
                    );
                })}
            </Grid>
        </Container>
    );
}
