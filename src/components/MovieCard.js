// ============================================
// FILE: src/components/MovieCard.js
// ============================================

// Import CSS
import "./MovieCard.css";

function MovieCard(props) {

  return (

    <div className="movie-card">

      {/* Movie Title */}
      <h2>{props.title}</h2>

      {/* Year */}
      <p>
        <strong>Year:</strong>
        {props.year}
      </p>

      {/* Rating */}
      <p>
        <strong>Rating:</strong>
        ⭐ {props.rating}
      </p>

      {/* Genre */}
      <p>
        <strong>Genre:</strong>
        {props.genre}
      </p>

      {/* Description */}
      <p>
        <strong>Description:</strong>
        {props.description}
      </p>

    </div>
  );
}

export default MovieCard;
