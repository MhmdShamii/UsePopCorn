import "./App.css";
import { useEffect, useState } from "react";
import NavBar from "./components/NavBar.js";
import Logo from "./components/Logo.js";
import Search from "./components/Search.js";
import NumOfMovies from "./components/NumOfMovies.js";
import Main from "./components/Main.js";
import Box from "./components/Box.js";
import MoviesList from "./components/MovieList.js";
import SelectedMovie from "./components/SelectedMovies.js";
import Summary from "./components/Summary.js";
import WatchedList from "./components/WatchedList.js";
import ErrorMessage from "./components/ErrorMessage.js";
import Loader from "./components/Loader.js";

const KEY = process.env.REACT_APP_API_KEY;

function App() {
  const [movies, setMovies] = useState([]);
  const [watched, setWatched] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [selectedMovieId, setSelectedMovieId] = useState(null);

  useEffect(
    function () {
      const abortController = new AbortController();
      async function fetchMovies() {
        try {
          setIsLoading(true);
          setError("");
          const res = await fetch(
            `http://www.omdbapi.com/?apikey=${KEY}&s=${query}`,
            { signal: abortController.signal }
          );
          if (!res.ok)
            throw new Error("Something went wrong with fetching movies");
          const data = await res.json();
          if (data.Response === "False") throw new Error("Movie not found");

          setMovies(data.Search);
          setIsLoading(false);
          setError("");
        } catch (err) {
          if (err.name !== "AbortError") {
            setError(err.message);
          }
        }
      }
      if (query.length < 3) {
        setMovies([]);
        setError("");
        return;
      }

      fetchMovies();
      return function () {
        abortController.abort();
      };
    },
    [query]
  );

  function handleSelectMovie(id) {
    setSelectedMovieId((selectedId) => (id === selectedId ? null : id));
  }
  function handleClosingSelected() {
    setSelectedMovieId(null);
  }

  function handleAddWatched(movie) {
    setWatched((watched) => [...watched, movie]);
  }

  function handleRemoveWatched(id) {
    setWatched((watched) => watched.filter((movie) => movie.imdbID !== id));
  }

  return (
    <>
      <NavBar>
        <Logo />
        <Search setQuery={setQuery} query={query} />
        <NumOfMovies movies={movies} />
      </NavBar>

      <Main>
        <Box>
          {isLoading && !error && <Loader />}
          {!isLoading && !error && (
            <MoviesList movies={movies} setSelectedMovie={handleSelectMovie} />
          )}
          {error && <ErrorMessage message={error} />}
        </Box>

        <Box>
          {selectedMovieId ? (
            <SelectedMovie
              selectedMovieId={selectedMovieId}
              handleClosingSelected={handleClosingSelected}
              onAddWatched={handleAddWatched}
              watched={watched}
            />
          ) : (
            <>
              <Summary watched={watched} />
              <WatchedList
                watched={watched}
                onRemoveWatched={handleRemoveWatched}
              />
            </>
          )}
        </Box>
      </Main>
    </>
  );
}

export default App;
