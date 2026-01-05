'use client';
import { FilmSlateIcon } from '@phosphor-icons/react';
import ImageFallback from '../template/ImageFallback';
import Wrap from '../template/Wrap';

interface PosterMovieProps {
    url: string;
    title: string;
}
export default function PosterMovie(props: PosterMovieProps) {
    return (
        <Wrap className="h-72 w-48 md:h-96 md:w-80 lg:h-175 lg:min-w-125 relative overflow-hidden rounded-lg m-auto">
            <ImageFallback
                url={props.url}
                imgAlt={`Pôster do filme ${props.title}`}
            >
                <FilmSlateIcon className="w-1/2 h-2/3 text-slate-800"></FilmSlateIcon>
            </ImageFallback>
        </Wrap>
    );
}
