import Link from 'next/link';
import Container from '../template/Container';
import Description from '../template/Description';
import Flex from '../template/Flex';
import Title from '../template/Title';
import PosterMovie from './PosterMovie';

interface MovieCardHighlightProps {
    movie: Movie;
    className?: string;
}
export default function MovieCardHighlight(props: MovieCardHighlightProps) {
    return (
        <Container className={props.className}>
            <Flex className="gap-8 flex-col-reverse lg:flex-row">
                <Flex
                    col
                    className="flex-1 items-start"
                >
                    <Title
                        aling="left"
                        text={props.movie.title}
                    />
                    <Description
                        text={props.movie.description}
                        className="text-xl text-justify"
                    />
                    <Link
                        href={`/catalog/${props.movie.id}`}
                        className=" px-3 py-3 bg-red-kino font-semibold rounded-lg hover:brightness-75"
                    >
                        Mais Detalhes
                    </Link>
                </Flex>
                <PosterMovie
                    url={props.movie.poster_path}
                    title={props.movie.title}
                />
            </Flex>
        </Container>
    );
}
