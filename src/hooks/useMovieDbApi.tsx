const BASE_URL = process.env.NEXT_PUBLIC_URL_BASE;
const BG_MOVIE_URL = process.env.NEXT_PUBLIC_BG_MOVIE_URL;
const READER_TOKEN = process.env.NEXT_PUBLIC_READING_TOKEN;
export default function useMovieDbApi() {
    async function get(pathUrl: string, params?: string) {
        const path = pathUrl.startsWith('/') ? pathUrl.substring(1) : pathUrl;

        try {
            const response = await fetch(`${BASE_URL}/${path}?language=pt-br&page=1${params ? `&${params}` : ''}`, {
                method: 'GET',
                headers: {
                    accept: 'application/json',
                    Authorization: `Bearer ${READER_TOKEN}`,
                },
            });

            const json = await response.json();

            return {
                json,
                status: response.status,
            };
        } catch (error) {
            console.log(error);
            throw error;
        }
    }

    function formatImageUrl(url: string) {
        if (!url) return;
        return `${BG_MOVIE_URL}${url}`;
    }

    async function getMoviesLauch(): Promise<Movie[]> {
        const { json, status } = await get('movie/now_playing');
        const slicedResponse = json.results.slice(0, 12);
        return slicedResponse.map((item: any) => {
            return {
                id: item.id,
                title: item.title,
                description: item.overview,
                backdrop_path: formatImageUrl(item.backdrop_path),
                poster_path: formatImageUrl(item.poster_path),
                vote_average: item.vote_average,
                release_date: new Date(item.release_date),
            };
        });
    }

    async function getGenres(movieId: string) {
        const { json } = await get(`/movie/${movieId}`);
        return json.genres.map((genre: any) => {
            return {
                id: genre.id,
                name: genre.name,
            };
        });
    }

    async function getMovieDetails(idMovie: string): Promise<MovieDetails> {
        const { json } = await get(`/movie/${idMovie}`, 'append_to_response=credits');
        console.log(json);

        return {
            id: json.id,
            title: json.title,
            description: json.overview,
            backdrop_path: formatImageUrl(json.backdrop_path) as string,
            poster_path: formatImageUrl(json.poster_path) as string,
            vote_average: json.vote_average,
            release_date: new Date(json.release_date),
            originalTitle: json.original_title,
            genres: json.genres.map((g: any) => {
                return {
                    id: g.id,
                    name: g.name,
                };
            }),
            actors: json.credits.cast.slice(0, 10).map((a: any) => {
                return {
                    id: a.id,
                    name: a.name,
                    avatar: formatImageUrl(a.profile_path),
                    character: a.character,
                };
            }),
            duration: json.runtime,
        };
    }

    async function getSimilarMovies(idMovie: string): Promise<Movie[]> {
        const { json } = await get(`/movie/${idMovie}/similar`);
        const selected = json.results.slice(0, 9);
        return selected.map((item: any) => {
            return {
                id: item.id,
                title: item.title,
                description: item.overview,
                backdrop_path: formatImageUrl(item.backdrop_path),
                poster_path: formatImageUrl(item.poster_path),
                vote_average: item.vote_average,
                release_date: new Date(item.release_date),
            };
        });
    }

    async function getActorDetails(idActor: string): Promise<ActorDetails> {
        const { json } = await get(`/person/${idActor}`);
        return {
            id: json.id,
            name: json.name,
            biography: json.biography,
            avatar: formatImageUrl(json.profile_path) ?? '',
            birth: new Date(json.birthday),
            birthLocal: json.place_of_birth,
            gender: json.gender === 1 ? 'Feminio' : 'Masculino',
        };
    }

    async function getImagesActor(idActor: string) {
        const { json } = await get(`/person/${idActor}/images`);
        return json.profiles.map((img: any) => formatImageUrl(img.file_path));
    }

    async function getActorSimilarMovies(idActor: string): Promise<Movie[]> {
        const { json } = await get(`/person/${idActor}/movie_credits`);
        const selected = json.cast.slice(0, 9);
        return selected.map((item: any) => {
            return {
                id: item.id,
                title: item.title,
                description: item.overview,
                backdrop_path: formatImageUrl(item.backdrop_path),
                poster_path: formatImageUrl(item.poster_path),
                vote_average: item.vote_average,
                release_date: new Date(item.release_date),
            };
        });
    }

    return {
        getMoviesLauch,
        getGenres,
        getMovieDetails,
        getSimilarMovies,
        getActorDetails,
        getImagesActor,
        getActorSimilarMovies,
    };
}
