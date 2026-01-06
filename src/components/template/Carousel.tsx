'use client';

import { Children, cloneElement, JSX, useEffect, useRef, useState } from 'react';
import Wrap from './Wrap';
import Container from './Container';
import Flex from './Flex';
import { mergeClass } from '@/utils/mergeClass';
import { CaretLeftIcon, CaretRightIcon } from '@phosphor-icons/react';

interface CarouselProps {
    children: JSX.Element[];
    automaticSlide?: boolean;
}

interface NextButtonProps {
    left?: boolean;
    right?: boolean;
    children: React.ReactNode;
    onClick: () => void;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}

function NextButton(props: NextButtonProps) {
    return (
        <button
            onClick={props.onClick}
            onMouseEnter={props.onMouseEnter}
            onMouseLeave={props.onMouseLeave}
            className={mergeClass(
                `
                group absolute top-0 flex lg:h-full h-1/2
                cursor-pointer items-center justify-center px-4
                focus:outline-none
                `,
                { 'left-0': props.left, 'right-0': props.right }
            )}
        >
            <span
                className="
                inline-flex h-10 w-10 items-center justify-center
                rounded-full bg-gray-700/30
                group-focus:outline-none group-focus:ring-4 group-focus:ring-white
                group-hover:bg-gray-800/60
                "
            >
                {props.children}
            </span>
        </button>
    );
}

export default function Carousel(props: CarouselProps) {
    const NUMBER_OF_ITENS = props.children.length;
    const lastIndex = NUMBER_OF_ITENS - 1;

    const [nowIndex, setNowIndex] = useState<number>(0);

    const carouselRef = useRef<HTMLDivElement | null>(null);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
    const animationRef = useRef<HTMLDivElement | null>(null);

    const TIME = 10000;

    function startSlide() {
        if (!props.automaticSlide) return;

        if (animationRef.current) {
            animationRef.current.style.display = 'block';
        }

        intervalRef.current = setInterval(() => {
            if (animationRef.current) {
                animationRef.current.style.display = 'block';
            }
            nextSlide();
        }, TIME);
    }

    function stopSlide() {
        if (animationRef.current) {
            animationRef.current.style.display = 'none';
        }

        if (intervalRef.current) {
            clearInterval(intervalRef.current);
            intervalRef.current = null;
        }
    }

    useEffect(() => {
        if (!carouselRef.current) return;

        const itens = Array.from(carouselRef.current.children);
        const widht = carouselRef.current.offsetWidth;

        itens.forEach((item: any, i: number) => {
            item.style.transform = `translateX(${(i - nowIndex) * widht}px)`;
        });
    }, [nowIndex]);

    function nextSlide() {
        setNowIndex((prevIndex: number) => {
            return prevIndex === lastIndex ? 0 : prevIndex + 1;
        });
    }

    function previousSlide() {
        setNowIndex((prevIndex: number) => {
            return prevIndex === 0 ? lastIndex : prevIndex - 1;
        });
    }

    useEffect(() => {
        startSlide();
        return () => stopSlide();
    }, [NUMBER_OF_ITENS]);

    return (
        <Wrap className="relative">
            <Container className="relative w-5/6">
                <Wrap>
                    <div
                        className="relative rounded-lg mb-5"
                        ref={carouselRef}
                        onMouseEnter={stopSlide}
                        onMouseLeave={startSlide}
                    >
                        {Children.map(props.children, (element: JSX.Element, i) => {
                            const elementProps = element.props;
                            return cloneElement(element, {
                                ...elementProps,
                                className: `${i === nowIndex ? '' : 'hidden'}`,
                            });
                        })}
                    </div>

                    <Flex className="bottom-5 z-30 gap-3">
                        {Array.from({ length: NUMBER_OF_ITENS }).map((_, i) => {
                            return (
                                <button
                                    key={i}
                                    className={mergeClass('h-3 w-3 rounded-full bg-gray-800 cursor-pointer', {
                                        'bg-gray-500': i === nowIndex,
                                    })}
                                    onClick={() => {
                                        setNowIndex(i);
                                    }}
                                />
                            );
                        })}
                    </Flex>
                </Wrap>

                <Wrap className="absolute h-1 bottom-0">
                    <div
                        ref={animationRef}
                        onAnimationEnd={() => {
                            animationRef.current!.style.display = 'none';
                        }}
                        className="rounded-lg h-full animate-[timer_9.8s_ease-in-out] bg-red-500"
                    ></div>
                </Wrap>
            </Container>

            <NextButton
                left
                onClick={previousSlide}
                onMouseEnter={stopSlide}
                onMouseLeave={startSlide}
            >
                <CaretLeftIcon size={20} />
                <span className="hidden">Anterior</span>
            </NextButton>

            <NextButton
                right
                onClick={nextSlide}
                onMouseEnter={stopSlide}
                onMouseLeave={startSlide}
            >
                <CaretRightIcon size={20} />
                <span className="hidden">Próximo</span>
            </NextButton>
        </Wrap>
    );
}
