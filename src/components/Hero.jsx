import "./Hero.css";

function Hero() {
  return (
    <section className="hero">

      <div className="hero-overlay">

        <div className="hero-content">
            <div className="leaf-decoration"></div>
          <h1>מקום בטוח</h1>

          <h2>
            להתחבר. להבין. לצמוח.
          </h2>

          <p>
            טיפול רגשי מותאם אישית, בגישה מקצועית וחמה,
            <br />
            כדי לעזור לך לחיות חיים מלאים ומאוזנים יותר.
          </p>

          <button onClick={() => document.getElementById('contact-bottom')?.scrollIntoView({ behavior: 'smooth', block: 'end' })}>
            קביעת שיחת היכרות
          </button>
        </div>

      </div>

    </section>
  );
}

export default Hero;