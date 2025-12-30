interface Movie {
    id: string;
    title: string;
    description: string;
    backdrop_path: string;
    poster_path: string;
    vote_average: number;
    release_date: Date;
}

type Genre = {
    id: string;
    name: string;
};
