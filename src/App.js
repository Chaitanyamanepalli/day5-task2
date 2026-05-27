// ============================================
// FILE: src/App.js
// ============================================

// Import useState hook
import { useState } from "react";

// Import MovieCard component
import MovieCard from "./components/MovieCard";

// Import CSS
import "./App.css";

function App() {

  // ============================================
  // MOVIES STATE
  // ============================================

  const [movies] = useState([

    {
      id: 1,
      title: "Inception",
      year: 2010,
      rating: 8.8,
      genre: "Sci-Fi",
      description: "A mind bending sci-fi movie."
    },

    {
      id: 2,
      title: "John Wick",
      year: 2014,
      rating: 8.0,
      genre: "Action",
      description: "An action thriller movie."
    },

    {
      id: 3,
      title: "Interstellar",
      year: 2014,
      rating: 8.7,
      genre: "Sci-Fi",
      description: "A space exploration movie."
    },

    {
      id: 4,
      title: "Joker",
      year: 2019,
      rating: 8.5,
      genre: "Drama",
      description: "Psychological drama movie."
    },

    {
      id: 5,
      title: "The Mask",
      year: 1994,
      rating: 7.0,
      genre: "Comedy",
      description: "Comedy fantasy movie."
    }

  ]);

  // ============================================
  // SEARCH STATE
  // ============================================

  const [search, setSearch] = useState("");

  // ============================================
  // GENRE STATE
  // ============================================

  const [selectedGenre, setSelectedGenre] =
    useState("All");

  // ============================================
  // FILTER MOVIES
  // ============================================

  const filteredMovies = movies.filter((movie) => {

    const matchesSearch =
      movie.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesGenre =
      selectedGenre === "All" ||
      movie.genre === selectedGenre;

    return matchesSearch && matchesGenre;
  });

  // ============================================
  // UI
  // ============================================

  return (

    <div className="app">

      {/* Main Heading */}
      <h1 className="main-heading">
        Movie List Filter & Search
      </h1>

      {/* Search Input */}
      <input

        type="text"

        placeholder="Search movie..."

        className="search-input"

        value={search}

        onChange={(e) =>
          setSearch(e.target.value)
        }
      />

      {/* Genre Buttons */}
      <div className="genre-buttons">

        <button
          onClick={() => setSelectedGenre("All")}
        >
          All
        </button>

        <button
          onClick={() => setSelectedGenre("Action")}
        >
          Action
        </button>

        <button
          onClick={() => setSelectedGenre("Comedy")}
        >
          Comedy
        </button>

        <button
          onClick={() => setSelectedGenre("Drama")}
        >
          Drama
        </button>

        <button
          onClick={() => setSelectedGenre("Sci-Fi")}
        >
          Sci-Fi
        </button>

      </div>

      {/* Movie Container */}
      <div className="movie-container">

        {filteredMovies.length > 0 ? (

          filteredMovies.map((movie) => (

            <MovieCard

              key={movie.id}

              title={movie.title}

              year={movie.year}

              rating={movie.rating}

              genre={movie.genre}

              description={movie.description}
            />

          ))

        ) : (

          <h2>No Movies Found</h2>

        )}

      </div>

    </div>
  );
}

export default App;
