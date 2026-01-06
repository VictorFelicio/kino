'use client';
import { DnaIcon, MapPinAreaIcon, XCircleIcon } from '@phosphor-icons/react';
import Description from '../template/Description';
import Flex from '../template/Flex';
import Title from '../template/Title';
import { CalendarIcon } from '@phosphor-icons/react/dist/ssr';

interface ActorDetailsProps {
    actor: ActorDetails;
}

function NotBiography() {
    return (
        <Flex className="text-zinc-600">
            <XCircleIcon size={70} />
            <Title
                text="Biografia não encontrada"
                small
                className="w-fit text-center m-0 p-0"
            />
            <XCircleIcon size={70} />
        </Flex>
    );
}

export default function ActorDetails(props: ActorDetailsProps) {
    return (
        <Flex
            col
            className="bg-zinc-900 rounded-lg w-full justify-between items-center pt-16 md:pt-20 lg:pt-26"
        >
            <Title
                aling="center"
                text={props.actor.name}
            />
            <Flex className="gap-5 flex-wrap font-semibold text-balance text-center">
                {props.actor.gender && (
                    <span className="flex items-center gap-0.5">
                        <span>{<DnaIcon size={20} />}</span>Gênero: {props.actor.gender}
                    </span>
                )}
                {props.actor.birth && (
                    <span className="flex gap-0.5 items-center">
                        <span>{<CalendarIcon size={20} />}</span>Data de Nascimento:{' '}
                        {new Intl.DateTimeFormat('pt-BR').format(props.actor.birth)}
                    </span>
                )}
                {props.actor.gender && (
                    <span className="flex gap-0.5 items-center">
                        <span>{<MapPinAreaIcon size={20} />}</span>Local de Nascimento: {props.actor.birthLocal}
                    </span>
                )}
            </Flex>
            <Flex
                className="p-3 flex-1"
                col
            >
                {props.actor.biography ? (
                    <>
                        <Title
                            text={'Biografia'}
                            small
                            aling="center"
                            className="mb-0"
                        />
                        <Description
                            text={props.actor.biography}
                            className="text-justify mx-10 mb-5"
                        />
                    </>
                ) : (
                    <NotBiography />
                )}
            </Flex>
        </Flex>
    );
}
