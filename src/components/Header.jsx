const navItems = ["Home", "Studio", "Services", "Contact", "FAQs"];

export default function Header() {
  return (
    <header className="header">
      <a href="#" className="logo">
        Elementum
      </a>

      <nav className="nav">
        {navItems.map((item) => (
          <a href="#" key={item}>
            {item}
          </a>
        ))}
      </nav>

      <button className="menu-button" aria-label="Open menu">
        <span />
        <span />
      </button>
    </header>
  );
}