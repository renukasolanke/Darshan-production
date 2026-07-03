import './founder.css';

export default function Founder() {
  return (
    <section id="founder" className="founder">
      <div className="container founder__inner">
        <div className="founder__media">
          <div className="founder__photo-frame">
            <img
              src="/founder/aashish-jain.jpg"
              alt="Aashish Kailash Jain - Founder, Darshan Productions"
              className="founder__photo"
            />
          </div>
          <div className="founder__photo-tag">Vntr_00</div>
        </div>

        <div className="founder__content">
          <span className="founder__tag">// THE MASTERMIND</span>
          <h2 className="founder__name">AASHISH KAILASH JAIN</h2>
          <p className="founder__role">
            Founder, Director &amp; Producer — Darshan Productions
          </p>

          <div className="founder__stats">
            <div className="founder__stat">
              <span className="founder__stat-label">Genesis_2002</span>
              <p className="founder__stat-text">
                Founded Darshan Productions in 2002 to create impactful
                cinematic experiences.
              </p>
            </div>

            <div className="founder__stat">
              <span className="founder__stat-label">Leadership</span>
              <p className="founder__stat-text">
                Redefining storytelling through films, live productions,
                and multimedia.
              </p>
            </div>
          </div>

          <blockquote className="founder__quote">
            "Stories shape culture. Cinema shapes generations."
          </blockquote>
        </div>
      </div>
    </section>
  );
}
