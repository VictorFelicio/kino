import { useEffect, useState } from 'react';
import Flex from '../template/Flex';
import useMovieDbApi from '@/hooks/useMovieDbApi';
import { mergeClass } from '@/utils/mergeClass';

interface GenresProps {
    idMovie: string;
    isBig?: boolean;
}

export default function Genres(props: GenresProps) {
    const [genres, setGenres] = useState<Genre[]>();
    const { getGenres } = useMovieDbApi();

    useEffect(() => {
        getGenres(props.idMovie).then(setGenres);
    }, []);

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
