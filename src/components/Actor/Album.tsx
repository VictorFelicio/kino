'use client';
import { useEffect, useState } from 'react';
import Title from '../template/Title';
import Wrap from '../template/Wrap';
import useMovieDbApi from '@/hooks/useMovieDbApi';
import Carousel from '../template/Carousel';
import Image from 'next/image';
import Flex from '../template/Flex';
import Container from '../template/Container';

interface AlbumProps {
    idActor: string;
}

export default function Album(props: AlbumProps) {
    const [images, setImages] = useState<string[][]>([]);

    const { getImagesActor } = useMovieDbApi();

    useEffect(() => {
        getImagesActor(props.idActor).then((imagesAPI) => {
            const imagesBySlide = 3;
            let imagesRest = imagesAPI;

            const result = [];
            while (imagesRest.length >= imagesBySlide) {
                result.push(imagesRest.splice(0, imagesBySlide));
            }

            setImages(result);
        });
    }, []);

    if (images.length <= 0) return;

    return (
        <Wrap>
            <Title
                text={'Fotos do(a) artista'}
                small
                className="w-full"
                aling="center"
            />
            <Carousel>
                {images.map((group: string[], index) => {
                    return (
                        <Container key={index}>
                            <Flex className="justify-between w-full">
                                {group.map((imageLink) => {
                                    return (
                                        <Wrap
                                            key={imageLink}
                                            className="h-52 md:h-96 lg:min-h-150 relative overflow-hidden rounded-lg"
                                        >
                                            <Image
                                                src={imageLink}
                                                alt="Fotos do ator"
                                                className="object-contain"
                                                sizes="40vw"
                                                fill
                                            />
                                        </Wrap>
                                    );
                                })}
                            </Flex>
                        </Container>
                    );
                })}
            </Carousel>
        </Wrap>
    );
}
