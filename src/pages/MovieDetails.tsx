import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { Movie } from "../types/movie";

interface MovieDetailsData extends Movie {
    runtime: number;
    backdrop_path: string;
    tagline: string;
}

interface VideoItem {
    type: string;
    site: string;
    key: string;
}

const MovieDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [movie, setMovie] = useState<MovieDetailsData | null>(null);
    const [trailerKey, setTrailerKey] = useState<string | null>(null);

    useEffect(() => {
        const fetchDetails = async () => {
            const token = import.meta.env.VITE_TMDB_API_KEY;
            const options = { headers: { Authorization: `Bearer ${token}` } };

            try {
                const res = await fetch(
                    `https://api.themoviedb.org/3/movie/${id}?language=ru-RU`,
                    options,
                );
                const data = await res.json();
                setMovie(data);

                const videoRes = await fetch(
                    `https://api.themoviedb.org/3/movie/${id}/videos?language=ru-RU`,
                    options,
                );
                const videoData = await videoRes.json();

                const trailer = videoData.results?.find(
                    (v: VideoItem) =>
                        v.type === "Trailer" && v.site === "YouTube",
                );
                setTrailerKey(trailer?.key || null);
            } catch (e) {
                console.error("Ошибка при загрузке данных фильма:", e);
            }
        };
        fetchDetails();
        window.scrollTo(0, 0);
    }, [id]);

    if (!movie)
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white">
                <div className="animate-pulse text-xl">Загрузка...</div>
            </div>
        );

    return (
        <div className="min-h-screen bg-slate-950 text-white">
            {/* Фон с размытием */}
            <div className="relative h-[40vh] md:h-[60vh] w-full">
                <img
                    src={`https://image.tmdb.org/t/p/original${movie.backdrop_path}`}
                    className="w-full h-full object-cover opacity-30"
                    alt=""
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 to-transparent" />
                <button
                    onClick={() => navigate(-1)}
                    className="absolute top-6 left-6 bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl hover:bg-white/20 transition z-20"
                >
                    ← Назад
                </button>
            </div>

            <div className="max-w-6xl mx-auto px-6 -mt-32 relative z-10 pb-20">
                <div className="flex flex-col md:flex-row gap-10">
                    {/* Постер */}
                    <div className="w-64 flex-shrink-0 self-center md:self-start">
                        <img
                            src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                            className="rounded-2xl shadow-2xl border border-white/10"
                            alt={movie.title}
                        />
                    </div>

                    {/* Инфо */}
                    <div className="flex-1">
                        <h1 className="text-4xl md:text-6xl font-black mb-4 leading-tight">
                            {movie.title}
                        </h1>
                        <div className="flex flex-wrap gap-4 mb-6 items-center">
                            <span className="bg-yellow-500 text-black font-black px-3 py-1 rounded-lg text-sm">
                                {movie.vote_average?.toFixed(1)}
                            </span>
                            <span className="text-gray-300 font-medium">
                                {movie.release_date?.split("-")[0]}
                            </span>
                            <span className="text-gray-300 font-medium">
                                {movie.runtime} мин.
                            </span>
                        </div>

                        {movie.tagline && (
                            <p className="text-xl text-blue-400 italic mb-6">
                                "{movie.tagline}"
                            </p>
                        )}

                        <h3 className="text-2xl font-bold mb-3 text-white">
                            Обзор
                        </h3>
                        <p className="text-gray-400 leading-relaxed text-lg mb-10 max-w-3xl">
                            {movie.overview ||
                                "Описание на русском языке отсутствует."}
                        </p>

                        {/* Трейлер */}
                        {trailerKey && (
                            <div className="space-y-10">
                                <h3 className="text-2xl font-bold">Трейлер</h3>
                                <div className="aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">
                                    <iframe
                                        src={`https://www.youtube.com/embed/${trailerKey}`}
                                        title="Movie Trailer"
                                        className="w-full h-full"
                                        allowFullScreen
                                    ></iframe>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MovieDetails;
