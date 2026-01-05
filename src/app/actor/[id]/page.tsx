import ActorDetails from '@/components/Actor/ActorDetails';
import ActorSimiliarMovie from '@/components/Actor/ActorSimiliarMovie';
import Album from '@/components/Actor/Album';
import AvatarActor from '@/components/Actor/AvatarActor';
import Container from '@/components/template/Container';
import Wrap from '@/components/template/Wrap';
import useMovieDbApi from '@/hooks/useMovieDbApi';

export default async function Actor(props: any) {
    const { id } = await props.params;
    const { getActorDetails } = useMovieDbApi();
    const actorDetails = await getActorDetails(String(id));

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
            <Album idActor={id} />
            <ActorSimiliarMovie idActor={id} />
        </Wrap>
    );
}
