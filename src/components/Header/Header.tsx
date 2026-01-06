'use client';
import Link from 'next/link';
import Flex from '../template/Flex';
import Wrap from '../template/Wrap';
import { PopcornIcon } from '@phosphor-icons/react';

export default function Header() {
    return (
        <Wrap className="bg-neutral-950">
            <header className="p-4 px-auto">
                <Flex className="justify-around">
                    <Link
                        href={'/'}
                        className={`font-bold px-4 py-2 bg-red-kino
                                    flex gap-1 items-center justify-center rounded-lg
                            `}
                    >
                        <PopcornIcon size={20} />
                        Kino
                    </Link>
                    <Link
                        target="_blank"
                        href={'https://www.themoviedb.org/'}
                        className="font-bold px-4 hover:brightness-75"
                    >
                        The Movie DB
                    </Link>
                </Flex>
            </header>
        </Wrap>
    );
}
