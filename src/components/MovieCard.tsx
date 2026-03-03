import type { Movie } from "../types/movie";

interface MovieCardProps {
    movie: Movie;
}

const MovieCard = ({ movie }: MovieCardProps) => {
    const imageUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;

    return (
        <div className="bg-slate-800 rounded-lg overflow-hidden shadow-md hover:scale-105 transition-transform duration-300 flex flex-col h-full">
            <img
                src={
                    movie.poster_path
                        ? imageUrl
                        : "https://via.placeholder.com/500x750?text=Нет+постера"
                }
                alt={movie.title}
                className="w-full h-48 sm:h-64 md:h-[350px] object-cover"
            />
            <div className="p-2 md:p-4 flex-grow flex flex-col justify-between">
                <h3 className="font-bold text-xs md:text-lg line-clamp-2 leading-tight">
                    {movie.title}
                </h3>
                <div className="flex justify-between items-center mt-2">
                    <span className="text-[10px] md:text-sm text-gray-400">
                        {movie.release_date?.split("-")[0]}
                    </span>
                    <span className="bg-yellow-500 text-black text-[9px] md:text-xs font-black px-1.5 py-0.5 rounded">
                        {movie.vote_average.toFixed(1)}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default MovieCard;
