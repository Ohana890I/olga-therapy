import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <h2>אולגה אומנסקי</h2>
      </div>

   <ul className="navbar-links">
  <li><a href="#home">דף הבית</a></li>
  <li><a href="#about">אודות</a></li>
  <li><a href="#services">תחומי טיפול</a></li>
  <li><a href="#reviews">המלצות</a></li>
  <li><a href="#contact">צור קשר</a></li>
</ul>
      <button
        className="appointment-btn"
        onClick={() => document.getElementById('contact-bottom')?.scrollIntoView({ behavior: 'smooth', block: 'end' })}
      >
        קביעת פגישה
      </button>
    </nav>
  );
}

export default Navbar;