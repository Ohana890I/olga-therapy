import "./Stories.css";
import { useEffect, useState } from "react";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../firebase/firebase";

function Stories() {
  const [stories, setStories] = useState([]);

  useEffect(() => {
    const fetchStories = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "stories"));
        const data = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setStories(data.sort((a, b) => (b.createdAt || "") > (a.createdAt || "") ? 1 : -1).slice(0, 2));
      } catch (error) {
        console.error("Error fetching stories:", error);
      }
    };

    fetchStories();
  }, []);

  if (!stories.length) {
    return null;
  }

  return (
    <section className="stories">
      <span className="stories-tag">סיפורים</span>
      <h2>סיפורים אישיים של מטופלים</h2>
      <div className="stories-grid">
        {stories.map((story) => (
          <div key={story.id} className="story-card">
            <h3>{story.title}</h3>
            <p>{story.text}</p>
            <span className="story-author">{story.patient}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Stories;
