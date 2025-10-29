import ListElement from "./ListElement.js";

function MoviesList({ movies, setSelectedMovie }) {
  return (
    <ul className="list list-movies">
      {movies?.map((movie) => (
        <ListElement
          movie={movie}
          key={movie.imdbID}
          onClick={setSelectedMovie}
        />
      ))}
    </ul>
  );
}
export default MoviesList;
