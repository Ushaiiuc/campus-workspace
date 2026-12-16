import { useEffect, useState } from "react";
import { collection, query, where, onSnapshot } from "firebase/firestore";
import { db } from "@/lib/firebase";

// Live list of the signed-in user's own notes (filtered by userId, newest first).
export function useNotes(uid) {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!uid) return;
    const q = query(collection(db, "notes"), where("userId", "==", uid));
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list = snap.docs.map((d) => ({ id: d.id, ...d.data() }));
        // Sorted on the client so no composite index is required
        list.sort((a, b) => (b.createdAt?.toMillis?.() ?? Date.now()) - (a.createdAt?.toMillis?.() ?? Date.now()));
        setNotes(list);
        setLoading(false);
      },
      () => {
        setError("Could not load your notes. Check your connection and Firestore rules.");
        setLoading(false);
      }
    );
    return unsub;
  }, [uid]);

  return { notes, loading, error };
}
