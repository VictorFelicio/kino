import Cast from '@/components/Movie/Cast';
import MovieDetailsCard from '@/components/Movie/MovieDetailsCard';
import SimiliarMovie from '@/components/Movie/SimiliarMovie';
import Wrap from '@/components/template/Wrap';
import useMovieDbApi from '@/hooks/useMovieDbApi';

export default async function Movie(props: any) {
    const { getMovieDetails } = useMovieDbApi();

    const { id } = await props.params;

    const movieDetails: MovieDetails = await getMovieDetails(id as string);

    return (
        <Wrap>
            <MovieDetailsCard movie={movieDetails} />
            <Wrap>
                <Cast cast={movieDetails.actors} />
            </Wrap>
            <SimiliarMovie idMovie={id} />
        </Wrap>
    );
}
