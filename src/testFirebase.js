import { collection, addDoc } from "firebase/firestore";
import { db } from "./firebase/firebase";

export async function testFirebase() {
  try {
    await addDoc(collection(db, "test"), {
      message: "Firebase works!",
      createdAt: new Date(),
    });

    console.log("Success!");
  } catch (error) {
    console.error(error);
  }
}