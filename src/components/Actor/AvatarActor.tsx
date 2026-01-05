'use client';
import { UserIcon } from '@phosphor-icons/react';
import Flex from '../template/Flex';
import ImageFallback from '../template/ImageFallback';
import Wrap from '../template/Wrap';

interface AvatarActorProps {
    url: string;
    imgAlt: string;
}

export default function AvatarActor(props: AvatarActorProps) {
    return (
        <div className="absolute w-60 h-60 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-full p-3 bg-zinc-900 left-1/2 -translate-x-1/2 -translate-y-3/4">
            <Wrap className="relative h-full w-full rounded-full">
                <ImageFallback
                    url={props.url}
                    imgAlt={props.imgAlt}
                >
                    <Flex className="w-full h-full">
                        <UserIcon className="w-3/4 h-4/5 text-zinc-500" />
                    </Flex>
                </ImageFallback>
            </Wrap>
        </div>
    );
}
