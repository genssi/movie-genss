import { useState } from "react";
import { Link } from "react-router-dom"; // Добавляем навигацию
import { useMovies } from "../hooks/useMovies";
import MovieCard from "../components/MovieCard"; // ПРАВИЛЬНЫЙ ИМПОРТ
import SkeletonCard from "../components/SkeletonCard";

function Home() {
    const [searchTerm, setSearchTerm] = useState<string>("");
    const { movies, loading } = useMovies(searchTerm);

    return (
        <div className="min-h-screen p-4 md:p-8">
            <header className="max-w-7xl mx-auto mb-12 flex flex-col md:flex-row items-center justify-between gap-6 w-full text-left">
                <div>
                    <h1
                        className="text-3xl md:text-4xl font-black bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent cursor-pointer"
                        onClick={() => setSearchTerm("")}
                    >
                        MOVIE GENSS
                    </h1>
                    <p className="text-slate-400 text-sm mt-1">
                        {searchTerm ? `Результаты для: ${searchTerm}` : "Сегодня в тренде"}
                    </p>
                </div>

                <div className="relative w-full md:w-96">
                    <input
                        type="text"
                        placeholder="Поиск фильмов..."
                        className="w-full bg-slate-800 border border-slate-700 rounded-full py-3 px-6 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </header>

            <main className="max-w-7xl mx-auto px-2">
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-8">
                    {loading
                        ? Array.from({ length: 10 }).map((_, i) => <SkeletonCard key={i} />)
                        : movies.map((movie) => (
                              <Link key={movie.id} to={`/movie/${movie.id}`}>
                                  <MovieCard movie={movie} />
                              </Link>
                          ))}
                </div>
                
                {!loading && movies.length === 0 && (
                    <div className="text-center mt-20">
                        <p className="text-4xl mb-4">🍿</p>
                        <p className="text-gray-400 text-xl">Ничего не нашлось</p>
                    </div>
                )}
            </main>
        </div>
    );
}

export default Home;