import "./Contact.css";
import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import emailjs from "@emailjs/browser";
function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    message: "",
  });

  const [success, setSuccess] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await addDoc(collection(db, "appointments"), {
        ...formData,
        createdAt: new Date(),
      });




      await emailjs.send(
  "service_ysihpo7",
  "template_f6jyuk9",
  {
    name: formData.name,
    phone: formData.phone,
    email: formData.email,
    message: formData.message,
  },
  "vhiSaK6v-HT69yJ3P"
);

      setSuccess(true);

      setFormData({
        name: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error(error);
      alert("אירעה שגיאה בשליחת הפנייה");
    }
  };

  return (
    <section className="contact">
      <div className="contact-info">
        <span className="contact-tag">
          יצירת קשר
        </span>

        <h2>
          בואו נעשה את הצעד הראשון יחד
        </h2>

        <p>
          ניתן להשאיר פרטים ואחזור אליכם בהקדם,
          או ליצור קשר ישירות דרך WhatsApp.
        </p>

        <div className="contact-details">
          <p>📞 0548106104</p>
        </div>
      </div>

      <form className="contact-form" onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="שם מלא"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="tel"
          name="phone"
          placeholder="טלפון"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="אימייל"
          value={formData.email}
          onChange={handleChange}
        />

        <textarea
          name="message"
          placeholder="ספרו לי בקצרה איך אוכל לעזור..."
          rows="5"
          value={formData.message}
          onChange={handleChange}
          required
        />

        <button type="submit">
          שליחת פנייה
        </button>

        {success && (
          <p style={{ color: "green" }}>
            הפנייה נשלחה בהצלחה ✅
          </p>
        )}
      </form>

      <div id="contact-bottom" />
    </section>
  );
}

export default Contact;