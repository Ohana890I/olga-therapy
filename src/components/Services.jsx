import "./Services.css";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

function Services() {
  const [services, setServices] = useState([
    {
      title: "מדיטציות",
      text: "תרגולי מדיטציה והרפיה לחיזוק השקט הפנימי והאיזון היומיומי.",
      icon: "🧘‍♀️",
    },
    {
      title: "התמודדות עם חרדה",
      text: "כלים וליווי מקצועי להתמודדות עם מצבי לחץ וחרדה.",
      icon: "💙",
    },
    {
      title: "צמיחה אישית",
      text: "פיתוח ביטחון עצמי, מטרות אישיות והגשמה עצמית.",
      icon: "🌱",
    },
    {
      title: "זוגיות ויחסים",
      text: "חיזוק קשרים אישיים ושיפור התקשורת הבינאישית.",
      icon: "🤝",
    },
    {
      title: "משברי חיים",
      text: "ליווי בתקופות מאתגרות ושינויים משמעותיים בחיים.",
      icon: "✨",
    },
    {
      title: "איזון רגשי",
      text: "יצירת יציבות רגשית וכלים להתמודדות יומיומית.",
      icon: "🌿",
    },
  ]);

  useEffect(() => {
    fetchServices();
  }, []);

  const fetchServices = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "services"));
      if (querySnapshot.size > 0) {
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setServices(data.sort((a, b) => (a.order || 0) - (b.order || 0)));
      }
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  return (
    <section className="services">
      <span className="services-tag">
        תחומי טיפול
      </span>

      <h2>
        כיצד אוכל לעזור לך?
      </h2>

      <div className="services-grid">
        {services.map((service, index) => (
          <div key={service.id || index} className="service-card">
            <div className="service-icon">
              {service.icon}
            </div>

            <h3>{service.title}</h3>

            <p>{service.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Services;