'use client';
import { useEffect, useState } from 'react';
import Flex from './Flex';
import Image from 'next/image';
import { mergeClass } from '@/utils/mergeClass';

interface ImageFallbackProps {
    url: string;
    imgAlt: string;
    className?: string;
    children: React.ReactNode;
}

export default function ImageFallback(props: ImageFallbackProps) {
    const [imgDefault, setImgDefault] = useState(false);

    useEffect(() => {
        fetch(props.url).then((res) => setImgDefault(!res.ok));
    }, []);

    if (imgDefault || !props.url) {
        return (
            <Flex
                col
                className="h-full w-full absolute -z-30 border-2 border-red-500"
            >
                {props.children}
            </Flex>
        );
    }

    return (
        <Image
            fill
            alt={props.imgAlt}
            src={props.url}
            className={mergeClass(`object-cover border-2 border-blue-600`, props.className)}
            sizes="80vw"
        />
    );
}
