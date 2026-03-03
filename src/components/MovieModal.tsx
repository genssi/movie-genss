import { useEffect, useState } from "react";
import type { Movie } from "../types/movie";

interface MovieModalProps {
    movie: Movie;
    onClose: () => void;
}

const MovieModal = ({ movie, onClose }: MovieModalProps) => {
    const [trailerKey, setTrailerKey] = useState<string | null>(null);

    useEffect(() => {
        const fetchTrailer = async () => {
            const token = import.meta.env.VITE_TMDB_API_KEY;
            try {
                const response = await fetch(
                    `https://api.themoviedb.org/3/movie/${movie.id}/videos?language=ru-RU`,
                    {
                        headers: { Authorization: `Bearer ${token}` },
                    },
                );
                const data = await response.json();
                // Ищем именно трейлер на YouTube
                interface VideoResult {
                    type: string;
                    site: string;
                    key: string;
                }

                const trailer = data.results.find(
                    (vid: VideoResult) =>
                        vid.type === "Trailer" && vid.site === "YouTube",
                );
                setTrailerKey(trailer?.key || null);
            } catch (err) {
                console.error("Ошибка при загрузке трейлера", err);
            }
        };

        fetchTrailer();
        // Блокируем скролл страницы под модальным окном
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = "auto";
        };
    }, [movie.id]);

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={onClose}
        >
            <div
                className="bg-slate-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl relative border border-slate-700"
                onClick={(e) => e.stopPropagation()} // Чтобы окно не закрывалось при клике внутри него
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-10 bg-black/50 hover:bg-black w-10 h-10 rounded-full flex items-center justify-center transition-colors"
                >
                    ✕
                </button>

                {/* Секция с видео */}
                <div className="aspect-video bg-black w-full">
                    {trailerKey ? (
                        <iframe
                            src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1`}
                            title="YouTube video player"
                            className="w-full h-full"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                        ></iframe>
                    ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-500">
                            Трейлер не найден.
                        </div>
                    )}
                </div>

                {/* Описание фильма */}
                <div className="p-6 md:p-8">
                    <div className="flex justify-between items-start mb-4">
                        <h2 className="text-2xl md:text-3xl font-bold">
                            {movie.title}
                        </h2>
                        <span className="bg-yellow-500 text-black font-black px-2 py-1 rounded">
                            {movie.vote_average.toFixed(1)}
                        </span>
                    </div>

                    <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                        Дата выхода: {movie.release_date}
                    </p>

                    <h3 className="text-lg font-bold mb-2 text-blue-400">
                        Обзор
                    </h3>
                    <p className="text-gray-300 leading-relaxed italic">
                        {movie.overview ||
                            "Описание на русском языке временно отсутствует."}
                    </p>
                </div>
            </div>
        </div>
    );
};

export default MovieModal;
