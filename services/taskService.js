import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  DocumentData,
  getDocs,
  serverTimestamp,
  updateDoc,
} from "firebase/firestore";
import { db } from "../firebaseConfig";

// Define a Task type
export type Task = {
  id?: string;
  title: string;
  description: string;
  createdAt?: Date | null; // Firestore timestamps can be null if not set yet
};

// ➕ Add a new task
export const addTask = async (task: Omit<Task, "id" | "createdAt">) => {
  try {
    const docRef = await addDoc(collection(db, "tasks"), {
      title: task.title,
      description: task.description,
      createdAt: serverTimestamp(),
    });
    return docRef.id;
  } catch (error: any) {
    console.error("Error adding task:", error);
    throw new Error(error.message);
  }
};

// 📋 Get all tasks
export const getAllTasks = async (): Promise<Task[]> => {
  try {
    const snapshot = await getDocs(collection(db, "tasks"));
    return snapshot.docs.map((docSnap) => {
      const data = docSnap.data() as DocumentData;
      return {
        id: docSnap.id,
        title: data.title,
        description: data.description,
        createdAt: data.createdAt ? data.createdAt.toDate?.() ?? null : null,
      } as Task;
    });
  } catch (error: any) {
    console.error("Error fetching tasks:", error);
    throw new Error(error.message);
  }
};

// ✏️ Update a task
export const updateTask = async (
  id: string,
  updatedTask: Partial<Task>
): Promise<void> => {
  try {
    const taskRef = doc(db, "tasks", id);
    await updateDoc(taskRef, updatedTask as DocumentData);
  } catch (error: any) {
    console.error("Error updating task:", error);
    throw new Error(error.message);
  }
};

// ❌ Delete a task
export const deleteTaskById = async (id: string): Promise<void> => {
  try {
    const taskRef = doc(db, "tasks", id);
    await deleteDoc(taskRef);
  } catch (error: any ) {
    console.error("Error deleting task:", error);
    throw new Error(error.message);
  }
};
