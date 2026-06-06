export default function StorySections() {
  return (
    <section className="story section">
      <div className="glow" />

      <article className="story-row story-row-top">
        <div className="story-text">
          <h2>
            Tomorrow should
            <br />
            be <span className="underline">better</span> than today
          </h2>
          <p>
            We are a team of strategists, designers communicators, researchers.
            Together, we believe that progress only happens when you refuse to
            play things safe.
          </p>
          <a className="read-link" href="#">
            Read more
          </a>
        </div>

        <div className="image-composition image-right">
          <span className="coral-block" />
          <img
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=700&q=80"
            alt="People discussing work"
          />
        </div>
      </article>

      <article className="story-row story-row-bottom">
        <div className="image-composition image-left">
          <span className="triangle triangle-one" />
          <span className="triangle triangle-two" />
          <img
            src="https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=700&q=80"
            alt="Team working together"
          />
        </div>

        <div className="story-text">
          <h2>
            <span className="pill mint">See</span> how we can
            <br />
            help you <span className="underline">progress</span>
          </h2>
          <p>
            We add a layer of fearless insights and action that allows change
            makers to accelerate their progress in areas such as brand, design
            digital, comms and social research.
          </p>
          <a className="read-link" href="#">
            Read more
          </a>
        </div>
      </article>

      <div className="curve curve-one" />
      <div className="curve curve-two" />
    </section>
  );
}