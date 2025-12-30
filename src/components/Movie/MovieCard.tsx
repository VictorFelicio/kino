import { FilmSlateIcon } from '@phosphor-icons/react';
import Flex from '../template/Flex';
import ImageFallback from '../template/ImageFallback';
import Title from '../template/Title';
import Wrap from '../template/Wrap';
import Genres from './Genres';
import Vote from './Vote';
import { mergeClass } from '@/utils/mergeClass';

interface MovieCardProps {
    movie: Movie;
    className?: string;
}

export default function MovieCard(props: MovieCardProps) {
    return (
        <Wrap
            className={mergeClass(
                `rounded-2xl h-60 max-h-60 bg-black border border-white/20 group-hover:border-red-kino relative z-20`,
                props.className
            )}
        >
            <ImageFallback
                url={props.movie.backdrop_path}
                imgAlt={`Imagem do fundo do filme ${props.movie.title}`}
                className="opacity-40 group-hover:opacity-15 transition-all"
            >
                <FilmSlateIcon className={'w-1/2 h-2/3 transition-all'} />
            </ImageFallback>
            <Flex
                col
                className="h-60 z-50 justify-between py-10 px-2"
            >
                <Title
                    text={props.movie.title}
                    small
                    aling="left"
                    className="m-auto"
                />
                <Flex
                    col
                    className="justify-start items-start w-full"
                >
                    <Genres idMovie={props.movie.id} />
                    <Vote vote={props.movie.vote_average} />
                </Flex>
            </Flex>
        </Wrap>
    );
}
