const BASE_URL = process.env.NEXT_PUBLIC_URL_BASE;
const BG_MOVIE_URL = process.env.NEXT_PUBLIC_BG_FILE_URL;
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

    async function getMoviesLauch() {
        const { json, status } = await get('movie/now_playing');

        const slicedResponse = json.results.slice(0, 12);

        return slicedResponse;
    }

    return {
        getMoviesLauch,
    };
}
