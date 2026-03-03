import { useState, useEffect } from 'react';
import type { Movie } from '../types/movie';

export const useMovies = (query: string) => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchMovies = async () => {
      // Если строка поиска пустая, грузим популярные, если нет — ищем
      const endpoint = query 
        ? `/search/movie?query=${encodeURIComponent(query)}` 
        : '/movie/popular?';

      try {
        setLoading(true);
        const token = import.meta.env.VITE_TMDB_API_KEY;
        const response = await fetch(
          `https://api.themoviedb.org/3${endpoint}&language=ru-RU&page=1`,
          {
            headers: {
              accept: 'application/json',
              Authorization: `Bearer ${token}`
            }
          }
        );
        const data = await response.json();
        setMovies(data.results || []);
      } catch (err) {
        console.error("Ошибка:", err);
      } finally {
        setLoading(false);
      }
    };

    const timeoutId = setTimeout(() => {
      fetchMovies();
    }, 500);

    return () => clearTimeout(timeoutId);
  }, [query]); // Хук перезапустится при изменении query

  return { movies, loading };
};