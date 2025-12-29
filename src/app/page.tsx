'use client';
import Button from '@/components/template/Button';
import Carousel from '@/components/template/Carousel';
import Container from '@/components/template/Container';
import Description from '@/components/template/Description';
import Flex from '@/components/template/Flex';
import Grid from '@/components/template/Grid';
import ImageFallback from '@/components/template/ImageFallback';
import Title from '@/components/template/Title';
import Wrap from '@/components/template/Wrap';
import { HourglassMediumIcon } from '@phosphor-icons/react';

export default function Home() {
    return (
        <div className="relative w-96 h-96 border-2">
            <Title
                text="titulo"
                aling="left"
            />
            <Description text="ola mundo" />
            <ImageFallback
                url=""
                imgAlt="teste"
            >
                <HourglassMediumIcon size={150} />
            </ImageFallback>
        </div>
    );
}
