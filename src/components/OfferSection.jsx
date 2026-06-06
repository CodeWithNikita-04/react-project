const offers = [
  {
    eyebrow: "Office of multiple interest content",
    title: "Collaborative & partnership",
  },
  {
    eyebrow: "The hanger US Air force digital experimental",
    title: "We talk about our weight",
  },
  {
    eyebrow: "Delta faucet content, social, digital",
    title: "Piloting digital confidence",
  },
];

export default function OfferSection() {
  return (
    <section className="offer section">
      <div className="curve offer-curve" />

      <h2>
        What we <span className="pill mint">can</span>
        <br />
        <span className="underline">offer</span> you!
      </h2>

      <div className="offer-list">
        {offers.map((item) => (
          <a href="#" className="offer-row" key={item.title}>
            <span>{item.eyebrow}</span>
            <strong>{item.title}</strong>
            <em>→</em>
          </a>
        ))}
      </div>
    </section>
  );
}