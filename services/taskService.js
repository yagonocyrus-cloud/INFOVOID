// services/taskServices.js
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { auth, db } from "../firebaseConfig"; // Make sure auth is exported

/**
 * Add a new task for the currently logged-in user
 * @param {Object} task - { title: string, description: string }
 * @returns {Promise<string>} - The ID of the newly created task
 */
export const addTask = async (task) => {
  const user = auth.currentUser;
  if (!user) throw new Error("You must be logged in to add tasks");

  try {
    const docRef = await addDoc(collection(db, "users", user.uid, "tasks"), {
      title: task.title,
      description: task.description,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error) {
    console.error("Error adding task:", error);
    throw new Error(error.message);
  }
};

/**
 * Get all tasks for the currently logged-in user
 * @returns {Promise<Array>} - Array of tasks
 */
export const getAllTasks = async () => {
  const user = auth.currentUser;
  if (!user) throw new Error("You must be logged in to view tasks");

  try {
    const snapshot = await getDocs(collection(db, "users", user.uid, "tasks"));
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        title: data.title,
        description: data.description,
        createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : null,
      };
    });
  } catch (error) {
    console.error("Error fetching tasks:", error);
    throw new Error(error.message);
  }
};

/**
 * Update a task by ID
 * @param {string} id - Task document ID
 * @param {Object} updatedTask - { title?, description? }
 */
export const updateTask = async (id, updatedTask) => {
  const user = auth.currentUser;
  if (!user) throw new Error("You must be logged in to update tasks");

  try {
    const taskRef = doc(db, "users", user.uid, "tasks", id);
    await updateDoc(taskRef, updatedTask);
  } catch (error) {
    console.error("Error updating task:", error);
    throw new Error(error.message);
  }
};

/**
 * Delete a task by ID
 * @param {string} id - Task document ID
 */
export const deleteTaskById = async (id) => {
  const user = auth.currentUser;
  if (!user) throw new Error("You must be logged in to delete tasks");

  try {
    const taskRef = doc(db, "users", user.uid, "tasks", id);
    await deleteDoc(taskRef);
  } catch (error) {
    console.error("Error deleting task:", error);
    throw new Error(error.message);
  }
};
