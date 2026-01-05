'use client';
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
            <Container className="mt-32 md:mt-44 min-h-96 w-full">
                <div>{}</div>
            </Container>
        </Wrap>
    );
}
