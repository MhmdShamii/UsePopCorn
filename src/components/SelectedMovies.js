import { useEffect, useState } from "react";
import Loader from "./Loader";
import StarRating from "./StarRating";

const KEY = process.env.REACT_APP_API_KEY;

function SelectedMovie({
  selectedMovieId,
  handleClosingSelected,
  onAddWatched,
  watched,
}) {
  const [movie, setMovie] = useState(null);
  const [rating, setRating] = useState(0);
  const [Loading, setLoading] = useState(false);

  const isWatched = watched
    .map((movie) => movie.imdbID)
    .includes(selectedMovieId);

  const getUserRating = watched.find(
    (movie) => movie.imdbID === selectedMovieId
  )?.userRating;

  const {
    Title: title,
    Poster: poster,
    Plot: plot,
    Runtime: runtime,
    imdbRating,
    Released: released,
    Actors: actors,
    Director: director,
    Genre: genre,
  } = movie || {};

  useEffect(
    function () {
      async function fetchSelected() {
        setLoading(true);
        setRating(0);
        const res = await fetch(
          `http://www.omdbapi.com/?apikey=${KEY}&i=${selectedMovieId}`
        );

        const data = await res.json();
        setMovie(data);
        setLoading(false);
      }
      if (!selectedMovieId) {
        return;
      }
      fetchSelected();
    },
    [selectedMovieId]
  );

  useEffect(
    function () {
      if (!title) return;
      document.title = `Movie | ${title}`;

      return function () {
        document.title = "usePopcorn";
      };
    },
    [title]
  );

  useEffect(
    function () {
      function useCallback(e) {
        if (e.key === "Escape") {
          handleClosingSelected();
        }
      }

      document.addEventListener("keydown", useCallback);
      return function () {
        document.removeEventListener("keydown", useCallback);
      };
    },
    [handleClosingSelected]
  );

  function handleAdd() {
    const newWatchedMovie = {
      imdbID: selectedMovieId,
      Title: title,
      Poster: poster,
      imdbRating: Number(imdbRating),
      runtime: Number(runtime.split(" ").at(0)),
      userRating: rating,
    };

    onAddWatched(newWatchedMovie);
    handleClosingSelected();
  }

  return (
    <div className="details">
      {Loading ? (
        <Loader />
      ) : (
        <>
          <header>
            <button className="btn-back" onClick={handleClosingSelected}>
              &larr;
            </button>
            <img src={poster} alt={`Poster of ${movie} movie`} />
            <div className="details-overview">
              <h2>{title}</h2>
              <p>
                {released} &bull; {runtime}
              </p>
              <p>{genre}</p>
              <p>
                <span>⭐️</span>
                {imdbRating} IMDb rating
              </p>
            </div>
          </header>
          <section>
            <div className="rating">
              {!isWatched ? (
                <>
                  <StarRating
                    rateLimit={10}
                    size={24}
                    onSetRating={setRating}
                    value={rating}
                  />
                  {rating > 0 && (
                    <button className="btn-add" onClick={handleAdd}>
                      add to watched
                    </button>
                  )}
                </>
              ) : (
                <p>You Rated this movie {getUserRating} ⭐</p>
              )}
            </div>
            <p>
              <em>{plot}</em>
            </p>
            <p>Starring {actors}</p>
            <p>Directed by {director}</p>
          </section>
        </>
      )}
    </div>
  );
}
export default SelectedMovie;
