const floatingFaces = [
  "https://images.unsplash.com/photo-1531891437562-4301cf35b7e4?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1599566150163-29194dcaad36?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=80",
  "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
];

export default function Testimonial() {
  return (
    <section className="testimonial section">
      <h2>
        <span className="pill mint">What</span> our customer
        <br />
        says <span className="underline">About Us</span>
      </h2>

      <div className="testimonial-wrap">
        {floatingFaces.map((src, index) => (
          <img
            key={src}
            src={src}
            alt=""
            className={`floating-face face-${index + 1}`}
          />
        ))}

        <blockquote>
          <span className="quote quote-left">“</span>
          <p>
            Elementum delivered the site within the timeline as they requested.
            In the end, the client found a 50% increase in traffic within days
            since its launch. They also had an impressive ability to use
            technologies that the company hasn&apos;t used, which have also
            proved to be easy to use and reliable.
          </p>
          <span className="quote quote-right">”</span>
        </blockquote>
      </div>
    </section>
  );
}