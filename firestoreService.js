import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  updateDoc
} from "firebase/firestore";
import { db } from "./firebaseConfig";

// CREATE
export const addUserData = async (data) => {
  await addDoc(collection(db, "users"), data);
};

// READ
export const getUsers = async () => {
  const snapshot = await getDocs(collection(db, "users"));
  return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
};

// UPDATE
export const updateUser = async (id, data) => {
  const userRef = doc(db, "users", id);
  await updateDoc(userRef, data);
};

// DELETE
export const deleteUser = async (id) => {
  const userRef = doc(db, "users", id);
  await deleteDoc(userRef);
};
