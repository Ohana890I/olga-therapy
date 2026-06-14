import "./Updates.css";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

function Updates() {
  const [updates, setUpdates] = useState([]);

  useEffect(() => {
    const fetchUpdates = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "updates"));
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setUpdates(data.sort((a, b) => (b.createdAt || "") > (a.createdAt || "") ? 1 : -1));
      } catch (error) {
        console.error("Error fetching updates:", error);
      }
    };

    fetchUpdates();
  }, []);

  if (!updates.length) {
    return null;
  }

  return (
    <section className="updates">
      <span className="updates-tag">עדכונים</span>
      <h2>מה חדש מאולגה</h2>
      <div className="updates-grid">
        {updates.map((update) => (
          <div key={update.id} className="update-card">
            <h3>{update.title}</h3>
            <p>{update.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Updates;
