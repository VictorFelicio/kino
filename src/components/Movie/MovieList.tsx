'use client';
import Link from 'next/link';
import Container from '../template/Container';
import Grid from '../template/Grid';
import Title from '../template/Title';
import MovieCard from './MovieCard';
import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

interface MovieListProps {
    movies: Movie[];
    className?: string;
    title: string;
    isSmallTitle?: boolean;
}
export default function MovieList(props: MovieListProps) {
    const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
    return (
        <Container className={props.className}>
            <Title
                className="pl-2"
                aling="center"
                text={props.title}
                small={props.isSmallTitle}
            />
            <Grid className="md:grid-cols-2 lg:grid-cols-3 py-5">
                {props.movies.map((movie, index) => {
                    return (
                        <Link
                            key={movie.id}
                            href={`/catalog/${movie.id}`}
                            target="_blank"
                            className="relative group block p-2 h-full w-full"
                            onMouseEnter={() => setSelectedIndex(index)}
                            onMouseLeave={() => setSelectedIndex(null)}
                        >
                            <AnimatePresence>
                                {selectedIndex === index && (
                                    <motion.span
                                        className={`absolute inset-0 h-full w-full bg-red-kino/70 block  rounded-3xl`}
                                        layoutId="hoverBackground"
                                        initial={{ opacity: 0 }}
                                        animate={{
                                            opacity: 1,
                                            transition: { duration: 0.15 },
                                        }}
                                        exit={{
                                            opacity: 0,
                                            transition: { duration: 0.15, delay: 0.2 },
                                        }}
                                    />
                                )}
                            </AnimatePresence>
                            <MovieCard movie={movie} />
                        </Link>
                    );
                })}
            </Grid>
        </Container>
    );
}
