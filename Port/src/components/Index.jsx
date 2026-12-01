function Index({ active, onNavigate }) {
  const navItems = [
    { id: "home", label: "Home" },
    { id: "about", label: "About Me" },
    { id: "skills", label: "Skills" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "achievements", label: "Achievements" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <header className="navbar">

      <button
        className="logo"
        onClick={() => onNavigate("home")}
      >
        D<span>.</span>
      </button>

      <nav className="nav-links">

        {navItems.map((item, index) => (
          <button
            key={item.id}
            className={
              active === item.id
                ? "nav-item active"
                : "nav-item"
            }
            onClick={() => onNavigate(item.id)}
          >
            {index + 1}. {item.label}
          </button>
        ))}

      </nav>

    </header>
  );
}

export default Index;