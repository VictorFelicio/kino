import Flex from '../template/Flex';
import Title from '../template/Title';
import Wrap from '../template/Wrap';

interface MovieCardProps {
    movie: Movie;
    className?: string;
}

export default function MovieCard(props: MovieCardProps) {
    return (
        <Wrap
            className={`rounded-2xl h-60 max-h-60 bg-black border border-white/20 group-hover:border-red-kino relative z-20 `}
        >
            <Flex
                col
                className="h-60 z-50 justify-between py-10 px-2"
            >
                <Title
                    text={props.movie.title}
                    small
                    aling="left"
                />
            </Flex>
        </Wrap>
    );
}
