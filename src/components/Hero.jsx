const avatars = [
  "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1544723795-3fb6469f5b39?auto=format&fit=crop&w=300&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=80",
];

export default function Hero() {
  return (
    <section className="hero section">
      <div className="outline-shape left-shape" />
      <div className="purple-mark hero-mark" />

      <div className="hero-copy">
        <h1>
          The <span className="underline">thinkers</span> and
          <br />
          doers were <span className="pill pink">changing</span>
          <br />
          the <span className="pill mint">status</span> Quo with
        </h1>

        <p>
          We are a team of strategists, designers communicators, researchers.
          Together, we believe that progress only happens when you refuse to
          play things safe.
        </p>
      </div>

      <div className="avatar-cloud">
        {avatars.map((src, index) => (
          <img
            key={src}
            className={`avatar avatar-${index + 1}`}
            src={src}
            alt=""
          />
        ))}
      </div>
    </section>
  );
}