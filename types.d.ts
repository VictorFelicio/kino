interface Movie {
    id: string;
    title: string;
    description: string;
    backdrop_path: string;
    poster_path: string;
    vote_average: number;
    release_date: Date;
}

interface MovieDetails extends Movie {
    originalTitle: string;
    genres: Genre[];
    actors: Actor[];
    duration: number;
}

type Genre = {
    id: string;
    name: string;
};

type Actor = {
    id: string;
    name: string;
    avatar: string;
    character: string;
};

type ActorDetails = {
    id: string;
    name: string;
    avatar: string;
    biography: string;
    birth: Date;
    gender: string;
    birthLocal: string;
};
