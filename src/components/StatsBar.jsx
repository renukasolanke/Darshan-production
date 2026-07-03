import { Film, Drama, Users, Award } from 'lucide-react';
import { stats } from '../data/movies';
import './statsBar.css';

const icons = {
  film: Film,
  masks: Drama,
  users: Users,
  award: Award,
};

export default function StatsBar() {
  return (
    <section className="stats-bar">
      <div className="container stats-bar__inner">
        {stats.map((s) => {
          const Icon = icons[s.icon];
          return (
            <div key={s.label} className="stats-bar__item">
              <span className="stats-bar__icon">
                <Icon size={32} strokeWidth={1.5} />
              </span>
              <div>
                <strong>{s.value}</strong>
                <p>{s.label}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}