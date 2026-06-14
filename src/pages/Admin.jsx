import { useEffect, useState } from "react";
import { collection, getDocs, deleteDoc, doc, getDoc, setDoc, addDoc } from "firebase/firestore";
import { db } from "../firebase/firebase";
import "./Admin.css";

function Admin() {
  const [appointments, setAppointments] = useState([]);
  const [search, setSearch] = useState("");
  const [aboutText, setAboutText] = useState("");
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [updates, setUpdates] = useState([]);
  const [stories, setStories] = useState([]);
  const [isSaving, setIsSaving] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [activeTab, setActiveTab] = useState("appointments"); // appointments, about, services, testimonials, updates, stories

  // New service form
  const [newService, setNewService] = useState({ title: "", text: "", icon: "" });
  
  // New testimonial form
  const [newTestimonial, setNewTestimonial] = useState({ name: "", text: "" });

  // New update form
  const [newUpdate, setNewUpdate] = useState({ title: "", text: "" });
  const [editingUpdateId, setEditingUpdateId] = useState(null);

  // New story form
  const [newStory, setNewStory] = useState({ title: "", text: "", patient: "" });
  const [editingStoryId, setEditingStoryId] = useState(null);

  useEffect(() => {
    fetchAppointments();
    fetchAboutText();
    fetchServices();
    fetchTestimonials();
    fetchUpdates();
    fetchStories();
  }, []);

  const fetchAppointments = async () => {
    const querySnapshot = await getDocs(
      collection(db, "appointments")
    );

    const data = querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setAppointments(data);
  };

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

  const fetchServices = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "services"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setServices(data.sort((a, b) => (a.order || 0) - (b.order || 0)));
    } catch (error) {
      console.error("Error fetching services:", error);
    }
  };

  const fetchTestimonials = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "testimonials"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setTestimonials(data);
    } catch (error) {
      console.error("Error fetching testimonials:", error);
    }
  };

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

  const fetchStories = async () => {
    try {
      const querySnapshot = await getDocs(collection(db, "stories"));
      const data = querySnapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setStories(data.sort((a, b) => (b.createdAt || "") > (a.createdAt || "") ? 1 : -1));
    } catch (error) {
      console.error("Error fetching stories:", error);
    }
  };

  const saveAboutText = async () => {
    setIsSaving(true);
    try {
      await setDoc(doc(db, "settings", "about"), {
        text: aboutText
      });
      alert("תוכן About עודכן בהצלחה!");
      setEditMode(false);
    } catch (error) {
      console.error("Error saving about text:", error);
      alert("שגיאה בשמירה");
    }
    setIsSaving(false);
  };

  const addService = async () => {
    if (!newService.title || !newService.text || !newService.icon) {
      alert("מלא את כל השדות");
      return;
    }
    try {
      await addDoc(collection(db, "services"), {
        ...newService,
        order: services.length
      });
      setNewService({ title: "", text: "", icon: "" });
      fetchServices();
      alert("שירות נוסף בהצלחה!");
    } catch (error) {
      console.error("Error adding service:", error);
      alert("שגיאה בהוספת שירות");
    }
  };

  const deleteService = async (id) => {
    if (!window.confirm("למחוק שירות?")) return;
    try {
      await deleteDoc(doc(db, "services", id));
      fetchServices();
    } catch (error) {
      console.error("Error deleting service:", error);
    }
  };

  const addTestimonial = async () => {
    if (!newTestimonial.name || !newTestimonial.text) {
      alert("מלא את כל השדות");
      return;
    }
    try {
      await addDoc(collection(db, "testimonials"), {
        ...newTestimonial
      });
      setNewTestimonial({ name: "", text: "" });
      fetchTestimonials();
      alert("המלצה נוספה בהצלחה!");
    } catch (error) {
      console.error("Error adding testimonial:", error);
      alert("שגיאה בהוספת המלצה");
    }
  };

  const deleteTestimonial = async (id) => {
    if (!window.confirm("למחוק המלצה?")) return;
    try {
      await deleteDoc(doc(db, "testimonials", id));
      fetchTestimonials();
    } catch (error) {
      console.error("Error deleting testimonial:", error);
    }
  };

  const addUpdate = async () => {
    if (!newUpdate.title || !newUpdate.text) {
      alert("מלא את כל השדות");
      return;
    }

    try {
      if (editingUpdateId) {
        await setDoc(doc(db, "updates", editingUpdateId), {
          ...newUpdate,
          createdAt: new Date().toISOString(),
        });
        setEditingUpdateId(null);
        alert("עדכון עודכן בהצלחה!");
      } else {
        await addDoc(collection(db, "updates"), {
          ...newUpdate,
          createdAt: new Date().toISOString(),
        });
        alert("עדכון נוסף בהצלחה!");
      }
      setNewUpdate({ title: "", text: "" });
      fetchUpdates();
    } catch (error) {
      console.error("Error saving update:", error);
      alert("שגיאה בשמירת עדכון");
    }
  };

  const editUpdate = (update) => {
    setEditingUpdateId(update.id);
    setNewUpdate({ title: update.title, text: update.text });
  };

  const deleteUpdate = async (id) => {
    if (!window.confirm("למחוק עדכון?")) return;
    try {
      await deleteDoc(doc(db, "updates", id));
      fetchUpdates();
    } catch (error) {
      console.error("Error deleting update:", error);
    }
  };

  const addStory = async () => {
    if (!newStory.title || !newStory.text || !newStory.patient) {
      alert("מלא את כל השדות");
      return;
    }
    if (!editingStoryId && stories.length >= 2) {
      alert("ניתן להוסיף עד שני סיפורים בלבד.");
      return;
    }

    try {
      if (editingStoryId) {
        await setDoc(doc(db, "stories", editingStoryId), {
          ...newStory,
          createdAt: new Date().toISOString(),
        });
        setEditingStoryId(null);
        alert("הסיפור עודכן בהצלחה!");
      } else {
        await addDoc(collection(db, "stories"), {
          ...newStory,
          createdAt: new Date().toISOString(),
        });
        alert("הסיפור נוסף בהצלחה!");
      }
      setNewStory({ title: "", text: "", patient: "" });
      fetchStories();
    } catch (error) {
      console.error("Error saving story:", error);
      alert("שגיאה בשמירת סיפור");
    }
  };

  const editStory = (story) => {
    setEditingStoryId(story.id);
    setNewStory({ title: story.title, text: story.text, patient: story.patient });
  };

  const deleteStory = async (id) => {
    if (!window.confirm("למחוק סיפור?")) return;
    try {
      await deleteDoc(doc(db, "stories", id));
      fetchStories();
    } catch (error) {
      console.error("Error deleting story:", error);
    }
  };

  const deleteAppointment = async (id) => {
    if (!window.confirm("למחוק פנייה?")) return;

    await deleteDoc(doc(db, "appointments", id));

    setAppointments(
      appointments.filter((item) => item.id !== id)
    );
  };

  const logout = () => {
    localStorage.removeItem("adminAuth");
    window.location.href = "/admin-login";
  };

  const formatPhoneForWhatsApp = (phone) => {
    const clean = phone?.replace(/[^0-9]/g, "");

    if (clean?.startsWith("0")) {
      return `972${clean.slice(1)}`;
    }

    return clean;
  };

  return (
    <div className="admin-page">

      <div className="admin-header">
        <div className="admin-title">
          <h1>Admin Dashboard</h1>
          <p>אולגה אומנסקי</p>
        </div>

        <button
          className="logout-btn"
          onClick={logout}
        >
          התנתקות
        </button>
      </div>

      <div className="stats-card">
        <h3>סה״כ פניות</h3>
        <h1>{appointments.length}</h1>
      </div>

      <div className="admin-tabs">
        <button
          className={`tab-btn ${activeTab === "appointments" ? "active" : ""}`}
          onClick={() => setActiveTab("appointments")}
        >
          פניות ({appointments.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "about" ? "active" : ""}`}
          onClick={() => setActiveTab("about")}
        >
          אודות
        </button>
        <button
          className={`tab-btn ${activeTab === "services" ? "active" : ""}`}
          onClick={() => setActiveTab("services")}
        >
          שירותים ({services.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "testimonials" ? "active" : ""}`}
          onClick={() => setActiveTab("testimonials")}
        >
          המלצות ({testimonials.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "updates" ? "active" : ""}`}
          onClick={() => setActiveTab("updates")}
        >
          עדכונים ({updates.length})
        </button>
        <button
          className={`tab-btn ${activeTab === "stories" ? "active" : ""}`}
          onClick={() => setActiveTab("stories")}
        >
          סיפורים ({stories.length})
        </button>
      </div>

      {/* APPOINTMENTS TAB */}
      {activeTab === "appointments" && (
        <>
          <input
            className="search-input"
            placeholder="חיפוש לפי שם..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <div className="appointments-grid">
            {appointments
              .filter((item) =>
                item.name
                  ?.toLowerCase()
                  .includes(search.toLowerCase())
              )
              .map((item) => (
                <div
                  key={item.id}
                  className="appointment-card"
                >
                  <h3>👤 {item.name}</h3>

                  <p>📞 {item.phone}</p>

                  <p>📧 {item.email}</p>

                  <div className="card-message">
                    {item.message}
                  </div>

                  <div className="card-actions">
                    <a
                      className="whatsapp-link"
                      href={`https://wa.me/${formatPhoneForWhatsApp(item.phone)}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      WhatsApp
                    </a>

                    <button
                      className="delete-btn"
                      onClick={() =>
                        deleteAppointment(item.id)
                      }
                    >
                      מחק
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </>
      )}

      {/* ABOUT TAB */}
      {activeTab === "about" && (
        <div className="edit-about-section">
          <h3>✏️ עריכת תוכן "אודות"</h3>
          <p className="editor-hint">💡 הערה: הפרד בין פסקאות בשורה ריקה</p>
          {!editMode ? (
            <button
              className="edit-btn"
              onClick={() => setEditMode(true)}
            >
              ✏️ ערוך
            </button>
          ) : (
            <>
              <textarea
                className="about-editor"
                value={aboutText}
                onChange={(e) => setAboutText(e.target.value)}
                placeholder="כתוב את תוכן ה-About כאן. הפרד בין פסקאות בשורה ריקה (Enter פעמיים)"
              />
              <div className="editor-actions">
                <button
                  className="save-btn"
                  onClick={saveAboutText}
                  disabled={isSaving}
                >
                  {isSaving ? "שומר..." : "💾 שמור"}
                </button>
                <button
                  className="cancel-btn"
                  onClick={() => setEditMode(false)}
                >
                  ❌ ביטול
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* SERVICES TAB */}
      {activeTab === "services" && (
        <div className="management-section">
          <h2>🛠️ ניהול שירותים</h2>
          
          <div className="add-form">
            <h3>הוסף שירות חדש</h3>
            <input
              type="text"
              placeholder="כותרת (לדוגמה: מדיטציות)"
              value={newService.title}
              onChange={(e) =>
                setNewService({
                  ...newService,
                  title: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="תיאור"
              value={newService.text}
              onChange={(e) =>
                setNewService({
                  ...newService,
                  text: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="אימוג'י (לדוגמה: 🧘‍♀️)"
              value={newService.icon}
              onChange={(e) =>
                setNewService({
                  ...newService,
                  icon: e.target.value,
                })
              }
            />
            <button className="save-btn" onClick={addService}>
              ➕ הוסף שירות
            </button>
          </div>

          <div className="items-list">
            <h3>שירותים קיימים ({services.length})</h3>
            {services.map((service) => (
              <div key={service.id} className="item-card">
                <div className="item-header">
                  <span className="item-icon">{service.icon}</span>
                  <h4>{service.title}</h4>
                </div>
                <p>{service.text}</p>
                <button
                  className="delete-btn"
                  onClick={() => deleteService(service.id)}
                >
                  🗑️ מחק
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TESTIMONIALS TAB */}
      {activeTab === "testimonials" && (
        <div className="management-section">
          <h2>⭐ ניהול המלצות</h2>
          
          <div className="add-form">
            <h3>הוסף המלצה חדשה</h3>
            <input
              type="text"
              placeholder="שם הלקוח"
              value={newTestimonial.name}
              onChange={(e) =>
                setNewTestimonial({
                  ...newTestimonial,
                  name: e.target.value,
                })
              }
            />
            <textarea
              placeholder="תוכן ההמלצה"
              value={newTestimonial.text}
              onChange={(e) =>
                setNewTestimonial({
                  ...newTestimonial,
                  text: e.target.value,
                })
              }
            />
            <button className="save-btn" onClick={addTestimonial}>
              ➕ הוסף המלצה
            </button>
          </div>

          <div className="items-list">
            <h3>המלצות קיימות ({testimonials.length})</h3>
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="item-card">
                <div className="item-header">
                  <span className="stars">★★★★★</span>
                  <h4>{testimonial.name}</h4>
                </div>
                <p>"{testimonial.text}"</p>
                <button
                  className="delete-btn"
                  onClick={() => deleteTestimonial(testimonial.id)}
                >
                  🗑️ מחק
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* UPDATES TAB */}
      {activeTab === "updates" && (
        <div className="management-section">
          <h2>📰 ניהול עדכונים</h2>

          <div className="add-form">
            <h3>{editingUpdateId ? "ערוך עדכון" : "הוסף עדכון חדש"}</h3>
            <input
              type="text"
              placeholder="כותרת העדכון"
              value={newUpdate.title}
              onChange={(e) =>
                setNewUpdate({
                  ...newUpdate,
                  title: e.target.value,
                })
              }
            />
            <textarea
              placeholder="תוכן העדכון"
              value={newUpdate.text}
              onChange={(e) =>
                setNewUpdate({
                  ...newUpdate,
                  text: e.target.value,
                })
              }
            />
            <button className="save-btn" onClick={addUpdate}>
              {editingUpdateId ? "💾 עדכן" : "➕ הוסף עדכון"}
            </button>
          </div>

          <div className="items-list">
            <h3>עדכונים קיימים ({updates.length})</h3>
            {updates.map((update) => (
              <div key={update.id} className="item-card">
                <div className="item-header">
                  <h4>{update.title}</h4>
                </div>
                <p>{update.text}</p>
                <div className="card-actions">
                  <button
                    className="save-btn"
                    onClick={() => editUpdate(update)}
                  >
                    ✏️ ערוך
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteUpdate(update.id)}
                  >
                    🗑️ מחק
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STORIES TAB */}
      {activeTab === "stories" && (
        <div className="management-section">
          <h2>📖 ניהול סיפורים</h2>

          <div className="add-form">
            <h3>{editingStoryId ? "ערוך סיפור" : "הוסף סיפור חדש"}</h3>
            <input
              type="text"
              placeholder="כותרת הסיפור"
              value={newStory.title}
              onChange={(e) =>
                setNewStory({
                  ...newStory,
                  title: e.target.value,
                })
              }
            />
            <textarea
              placeholder="תוכן הסיפור"
              value={newStory.text}
              onChange={(e) =>
                setNewStory({
                  ...newStory,
                  text: e.target.value,
                })
              }
            />
            <input
              type="text"
              placeholder="שם המטופל (או כינוי)"
              value={newStory.patient}
              onChange={(e) =>
                setNewStory({
                  ...newStory,
                  patient: e.target.value,
                })
              }
            />
            <button className="save-btn" onClick={addStory}>
              {editingStoryId ? "💾 עדכן" : "➕ הוסף סיפור"}
            </button>
          </div>

          <div className="items-list">
            <h3>סיפורים קיימים ({stories.length})</h3>
            {stories.map((story) => (
              <div key={story.id} className="item-card">
                <div className="item-header">
                  <h4>{story.title}</h4>
                </div>
                <p>{story.text}</p>
                <p className="story-author">{story.patient}</p>
                <div className="card-actions">
                  <button
                    className="save-btn"
                    onClick={() => editStory(story)}
                  >
                    ✏️ ערוך
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => deleteStory(story.id)}
                  >
                    🗑️ מחק
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

    </div>
  );
}

export default Admin;