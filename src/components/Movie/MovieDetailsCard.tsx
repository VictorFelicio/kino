import Container from '../template/Container';
import Description from '../template/Description';
import Flex from '../template/Flex';
import Title from '../template/Title';
import Genres from './Genres';
import PosterMovie from './PosterMovie';
import Vote from './Vote';

interface MovieDetailsCardProps {
    movie: MovieDetails;
}

export default function MovieDetailsCard(props: MovieDetailsCardProps) {
    return (
        <Container>
            <Flex
                col
                className={`bg-neutral-950 rounded-lg mt-8 p-4 md:p-8 lg:flex-row`}
            >
                <PosterMovie
                    url={props.movie.poster_path}
                    title={props.movie.title}
                />
                <Flex
                    col
                    className="m-3 ml-8 gap-8 text-xl items-start"
                >
                    <Title
                        text={props.movie.title}
                        aling="center"
                        className="lg:text-start"
                    />
                    <Description
                        text={props.movie.description}
                        className="text-base"
                    />

                    <p>
                        Lançamento: {new Intl.DateTimeFormat('pt-br').format(new Date(`${props.movie.release_date}`))}
                    </p>
                    <p>Duração: {props.movie.duration} min</p>
                    <p>Título Original: {props.movie.originalTitle}</p>
                    <Flex
                        col
                        className="justify-start items-start w-full"
                    >
                        <Genres
                            idMovie={props.movie.id}
                            genresDefault={props.movie.genres}
                            isBig
                        />
                        <Vote
                            vote={props.movie.vote_average}
                            isBig
                        />
                    </Flex>
                </Flex>
            </Flex>
        </Container>
    );
}
