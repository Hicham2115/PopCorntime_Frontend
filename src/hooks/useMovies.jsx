import { useState, useEffect } from "react";
import axios from "axios";

const TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiJlMGMyYzJiMDViMjM3YjA2MTY0MTgxNDM0YTI4Mjg5NSIsIm5iZiI6MTcyODIxOTYzOS43NjcsInN1YiI6IjY3MDI4OWY3MTU5MmVmMWJhOTg1OGFlNiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.uymJxac4lP_TmRsjv4RCsWMO0SPYhqlMhQJLKKriEH8";
const BASE_URL = "https://api.themoviedb.org/3";

// Hook to fetch currently playing movies
export function useNowPlayingMovies() {
  const [movies, setMovies] = useState([]);

  useEffect(() => {
    axios
      .get(`${BASE_URL}/movie/now_playing?language=fr-FR&page=1`, {
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          accept: "application/json",
        },
      })
      .then((res) => {
        if (res.data.results) {
          setMovies(res.data.results);
        }
      })
      .catch((err) => {
        console.error("Failed to fetch movies:", err);
      });
  }, []);

  return { movies };
}

// Hook to generate mock showtimes for a movie
export function useMovieShowtimes(movieId) {
  const [showtimes, setShowtimes] = useState([]);

  useEffect(() => {
    if (!movieId) {
      setShowtimes([]);
      return;
    }

    // This is mock data, as TMDB doesn't provide real showtimes.
    const generateMockShowtimes = () => {
      const dates = [];
      for (let i = 0; i < 5; i++) {
        const date = new Date();
        date.setDate(date.getDate() + i);
        const dateString = date.toISOString().split("T")[0];
        dates.push({
          id: `${movieId}-date-${i}`,
          date: dateString,
          time: "14:00",
        });
        dates.push({
          id: `${movieId}-date-${i}-2`,
          date: dateString,
          time: "17:30",
        });
        dates.push({
          id: `${movieId}-date-${i}-3`,
          date: dateString,
          time: "21:00",
        });
      }
      return dates;
    };

    setShowtimes(generateMockShowtimes());
  }, [movieId]);

  return { showtimes };
}
