import "./About.css";
import OlgaImage from "../assets/Oga.jpeg";
import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";

function About() {
  const [aboutText, setAboutText] = useState("");

  useEffect(() => {
    const fetchAboutText = async () => {
      try {
        const docRef = doc(db, "settings", "about");
        const docSnap = await getDoc(docRef);
        
        if (docSnap.exists()) {
          setAboutText(docSnap.data().text);
        }
      } catch (error) {
        console.error("Error fetching about text:", error);
      }
    };

    fetchAboutText();
  }, []);

  return (
    <section className="about">
      <div className="about-content">
        <span className="about-tag">
          נעים להכיר
        </span>

        <h2>אני אולגה<br />אומנסקי</h2>

        {aboutText ? (
          aboutText.split("\n\n").map((paragraph, idx) => (
            <p key={idx}>{paragraph}</p>
          ))
        ) : (
          <>
            <p>
              מטפלת רגשית המאמינה בכוחו של קשר אישי,
              הקשבה אמיתית וליווי מקצועי בדרך לצמיחה
              ואיזון בחיים.
            </p>

            <p>
              אני מאמינה שלכל אחד יש את היכולת לגדול, להתחברות ולמצוא שלווה בתוך עצמו.
              בעבודה שלי, אני מציעה לך מרחב בטוח וללא שיפוט — מקום שבו אתה יכול להיות אתה,
              לחקור את הרגשות שלך ולהבין מה באמת חשוב לך.
            </p>

            <p>
              עובדת אני עם כלים מעשיים וחמים כדי לעזור לך לזהות דפוסים שמחזיקים בך,
              לבנות תוכניות התמודדות שמתאימות לך, ולחזור לביתך — לעצמך.
              בין אם אתה מרגיש תקוע, צריך חוסן רגשי או פשוט רוצה להרגיש קצת יותר חי —
              אני כאן כדי ללוות אותך בדרך.
            </p>
          </>
        )}
      </div>

      <div className="about-image">
        <img
          src={OlgaImage}
          alt="אולגה"
        />
      </div>
    </section>
  );
}

export default About;