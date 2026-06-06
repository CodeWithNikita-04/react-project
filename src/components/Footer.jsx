const footerGroups = [
  {
    title: "Company",
    links: ["Home", "Studio", "Service", "Blog"],
  },
  {
    title: "Terms & Policies",
    links: ["Privacy Policy", "Terms & Conditions", "Explore", "Accessibility"],
  },
  {
    title: "Follow Us",
    links: ["Instagram", "LinkedIn", "Youtube", "Twitter"],
  },
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-grid">
        {footerGroups.map((group) => (
          <div className="footer-col" key={group.title}>
            <h3>{group.title}</h3>
            {group.links.map((link) => (
              <a href="#" key={link}>
                {link}
              </a>
            ))}
          </div>
        ))}

        <div className="footer-col">
          <h3>Terms & Policies</h3>
          <p>1498w Fulton ste, STE 2D Chicago, IL 63867.</p>
          <p>(123) 456789000</p>
          <p>info@elementum.com</p>
        </div>
      </div>
    </footer>
  );
}