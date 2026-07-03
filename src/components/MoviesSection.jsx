import SectionHeading from './SectionHeading';
import MovieCard from './MovieCard';
import { movies } from '../data/movies';
import './moviesSection.css';

export default function MoviesSection() {
  return (
    <section id="movies" className="movies-section">
      <div className="container">
        <SectionHeading eyebrow="Our Movies" title="Stories That Stay With You" />
        <div className="movies-section__grid">
          {movies.map((m) => (
            <MovieCard key={m.id} movie={m} />
          ))}
        </div>
       
      </div>
    </section>
  );
}