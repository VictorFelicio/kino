'use client';
import { StarIcon } from '@phosphor-icons/react';
import Flex from '../template/Flex';
import { mergeClass } from '@/utils/mergeClass';

interface VoteProps {
    vote: number;
    isBig?: boolean;
}

export default function Vote(props: VoteProps) {
    return (
        <Flex className="mt-2">
            <StarIcon
                weight="fill"
                className={mergeClass('text-amber-400', { 'text-3xl': props.isBig })}
            />
            <span className={mergeClass('font-semibold', { 'text-xl': props.isBig })}>
                {props.vote.toFixed(1)} / 10
            </span>
        </Flex>
    );
}
