import "./Testimonials.css";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

function Testimonials() {
  const [testimonials, setTestimonials] = useState([
    {
      name: "שרית",
      text: "הרגשתי שאני נמצאת במקום בטוח ומכיל. התהליך עזר לי מאוד להתמודד עם תקופה מורכבת.",
    },
    {
      name: "נועה",
      text: "קיבלתי כלים פרקטיים שעזרו לי להחזיר את האיזון לחיים שלי. ממליצה מכל הלב.",
    },
    {
      name: "מיכל",
      text: "ליווי מקצועי, רגיש ואכפתי. חוויה משמעותית שהשפיעה עליי לטובה.",
    },
  ]);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  const fetchTestimonials = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "testimonials"));
      if (querySnapshot.size > 0) {
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setTestimonials(data);
      }
    } catch (error) {
      console.error("Error fetching testimonials:", error);
    }
  };

  return (
    <section className="testimonials">
      <span className="testimonials-tag">
        המלצות
      </span>

      <h2>
        מה מספרים המטופלים?
      </h2>

      <div className="testimonials-grid">
        {testimonials.map((review, index) => (
          <div key={review.id || index} className="testimonial-card">
            <div className="stars">★★★★★</div>

            <p>"{review.text}"</p>

            <h4>{review.name}</h4>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Testimonials;