'use client';
import ActorDetails from '@/components/Actor/ActorDetails';
import ActorSimiliarMovie from '@/components/Actor/ActorSimiliarMovie';
import Album from '@/components/Actor/Album';
import AvatarActor from '@/components/Actor/AvatarActor';
import Container from '@/components/template/Container';
import Wrap from '@/components/template/Wrap';
import useMovieDbApi from '@/hooks/useMovieDbApi';
import { useParams } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Actor() {
    const [actorDetails, setActorDetails] = useState<ActorDetails | null>();
    const { id } = useParams();
    const { getActorDetails } = useMovieDbApi();

    useEffect(() => {
        getActorDetails(String(id)).then(setActorDetails);
    }, []);

    console.log(actorDetails);

    return (
        <Wrap>
            <Container
                bigPadding
                className="mt-32 md:mt-44 min-h-96 w-full"
            >
                {actorDetails && (
                    <>
                        <AvatarActor
                            url={actorDetails?.avatar}
                            imgAlt={actorDetails?.name}
                        />
                        <ActorDetails actor={actorDetails} />
                    </>
                )}
            </Container>
            {actorDetails && <Album idActor={id as string} />}
            {actorDetails && <ActorSimiliarMovie idActor={id as string} />}
        </Wrap>
    );
}
