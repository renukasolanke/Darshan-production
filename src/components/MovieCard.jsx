import './movieCard.css';

export default function MovieCard({ movie }) {
  return (
    <div className="movie-card">
      <div className="movie-card__poster">
        <img
          src={movie.image}
          alt={movie.title}
          className="movie-card__poster-img"
          style={{ objectPosition: movie.imagePosition || 'center' }}
        />
        <div className="movie-card__poster-glow" />
      </div>
      <div className="movie-card__info">
        <h4>{movie.title}</h4>
        <span className="movie-card__tagline">{movie.tagline}</span>
        <p>{movie.genre} • {movie.year}</p>
      </div>
    </div>
  );
}