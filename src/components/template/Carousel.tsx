'use client';
import { Children, cloneElement, JSX, useRef, useState } from 'react';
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
}

function NextButton(props: NextButtonProps) {
    return (
        <button
            className={mergeClass(
                `
                        group absolute top-0 flex h-full
                        cursor-pointer items-center justify-center px-4
                        focus:outline-none
                        `,
                { 'left-0': props.left, 'right-0': props.right }
            )}
        >
            <span
                className={`
                            inline-flex h-10 w-10 items-center justify-center
                            rounded-full bg-gray-700/30
                            group-focus:outline-none group-focus:ring-4 group-focus:ring-white
                            group-hover:bg-gray-800/60
                            `}
            >
                {props.children}
            </span>
        </button>
    );
}

export default function Carousel(props: CarouselProps) {
    const NUMBER_OF_ITENS = props.children.length;

    const [nowIndex, setNowIndex] = useState(0);
    const carouselRef = useRef(null);
    const intervalRef = useRef(null);
    const animationRef = useRef(null);

    return (
        <Wrap>
            <Container>
                <Wrap>
                    <div className="relative rounded-lg mb-5">
                        {Children.map(props.children, (element: JSX.Element, i) => {
                            const elementProps = element.props;
                            return cloneElement(element, {
                                className: `${i === nowIndex ? '' : 'hidden'}`,
                            });
                        })}
                    </div>
                    <Flex className="absolute bottom-5 left-1/2 z-30 translate-x-1/2 gap-2">
                        {Array.from({ length: NUMBER_OF_ITENS }).map((_, i) => {
                            return (
                                <button
                                    key={i}
                                    className={mergeClass('h-3 w-3 rounded-full bg-gray-800', {
                                        'bg-gray-500': i === nowIndex,
                                    })}
                                ></button>
                            );
                        })}
                    </Flex>
                </Wrap>
            </Container>

            <NextButton left>
                <CaretLeftIcon size={20} />
                <span className="hidden">Anterior</span>
            </NextButton>
            <NextButton right>
                <CaretRightIcon size={20} />
                <span className="hidden">Próximo</span>
            </NextButton>
        </Wrap>
    );
}
