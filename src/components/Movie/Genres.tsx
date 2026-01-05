'use client';
import { useEffect, useState } from 'react';
import Flex from '../template/Flex';
import useMovieDbApi from '@/hooks/useMovieDbApi';
import { mergeClass } from '@/utils/mergeClass';
import Skeleton from '../template/Skeleton';

interface GenresProps {
    idMovie: string;
    genresDefault?: Genre[];
    isBig?: boolean;
}

export default function Genres(props: GenresProps) {
    const [genres, setGenres] = useState<Genre[] | null>(null);
    const { getGenres } = useMovieDbApi();

    useEffect(() => {
        if (props.genresDefault && props.genresDefault?.length > 0) {
            setGenres(props.genresDefault);
            return;
        }
        getGenres(props.idMovie).then(setGenres);
    }, []);
    if (!genres) {
        return (
            <Flex className="flex-wrap justify-start">
                {Array(4)
                    .fill(0)
                    ?.map((_, i) => {
                        return (
                            <Skeleton
                                key={i}
                                className="rounded-lg h-8 w-16"
                            />
                        );
                    })}
            </Flex>
        );
    }
    return (
        <Flex className="flex-wrap justify-start">
            {genres?.map((gen) => {
                return (
                    <span
                        className={mergeClass(`bg-red-kino/50 font-semibold backdrop-blur-md p-1 rounded-lg text-xs`, {
                            'text-lg': props.isBig,
                        })}
                        key={gen.id}
                    >
                        {gen.name}
                    </span>
                );
            })}
        </Flex>
    );
}
