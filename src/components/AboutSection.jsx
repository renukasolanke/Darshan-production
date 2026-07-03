import './aboutSection.css';

export default function AboutSection() {
  return (
    <section id="aboutus" className="about-section">
      <video
        className="about-section__bg-video"
        src="/videos/about-showreel.mp4"
        autoPlay
        muted
        loop
        playsInline
      />
      <div className="about-section__overlay" />

      <div className="container about-section__inner">
        <div className="about-section__text">
          <span className="eyebrow">About Us</span>
          <h2>Crafting Emotion Into Stories</h2>
          <p>
            Darshan Production is a creative filmmaking and theatre production house
            dedicated to bringing powerful stories to life. From gripping cinematic
            experiences to timeless stage performances, we aim to entertain, inspire
            and leave a lasting impact.
          </p>
        </div>
      </div>
    </section>
  );
}