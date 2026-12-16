import { useState } from "react";
import { addDoc, collection, deleteDoc, doc, serverTimestamp, updateDoc } from "firebase/firestore";
import PageHeading from "@/components/PageHeading";
import NoteForm from "@/components/NoteForm";
import NoteItem from "@/components/NoteItem";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { db } from "@/lib/firebase";
import { useAuth } from "@/context/AuthContext";
import { useNotes } from "@/hooks/useNotes";

export default function Notes() {
  const { user } = useAuth();
  const { notes, loading, error } = useNotes(user.uid);
  const [editingId, setEditingId] = useState(null);
  const [toDelete, setToDelete] = useState(null);
  const [feedback, setFeedback] = useState(null); // { type, text }

  const show = (type, text) => {
    setFeedback({ type, text });
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleAdd = async ({ title, content }) => {
    await addDoc(collection(db, "notes"), { title, content, userId: user.uid, createdAt: serverTimestamp() });
    show("success", "Note added.");
  };

  const handleSave = async (id, { title, content }) => {
    await updateDoc(doc(db, "notes", id), { title, content });
    setEditingId(null);
    show("success", "Note updated.");
  };

  const confirmDelete = async () => {
    try {
      await deleteDoc(doc(db, "notes", toDelete.id));
      show("success", "Note deleted.");
    } catch {
      show("destructive", "Could not delete the note. Please try again.");
    }
    setToDelete(null);
  };

  return (
    <div>
      <PageHeading title="My Notes" description="Add, edit and delete your personal notes. Only you can see them." />

      {feedback && (
        <Alert variant={feedback.type} className="mb-6"><AlertDescription>{feedback.text}</AlertDescription></Alert>
      )}
      {error && <Alert variant="destructive" className="mb-6"><AlertDescription>{error}</AlertDescription></Alert>}

      <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
        <Card className="h-fit">
          <CardHeader><CardTitle>New note</CardTitle></CardHeader>
          <CardContent><NoteForm onSubmit={handleAdd} /></CardContent>
        </Card>

        <section aria-label="Your notes" className="space-y-4">
          {loading && <p className="text-muted-foreground" role="status">Loading notes…</p>}
          {!loading && notes.length === 0 && (
            <p className="rounded-lg border border-dashed p-8 text-center text-muted-foreground">
              No notes yet. Use the form to add your first one.
            </p>
          )}
          {notes.map((note) => (
            <NoteItem
              key={note.id}
              note={note}
              isEditing={editingId === note.id}
              onEdit={setEditingId}
              onCancelEdit={() => setEditingId(null)}
              onSave={handleSave}
              onDelete={setToDelete}
            />
          ))}
        </section>
      </div>

      <Dialog open={Boolean(toDelete)} onOpenChange={(o) => !o && setToDelete(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete this note?</DialogTitle>
            <DialogDescription>“{toDelete?.title}” will be permanently removed. This cannot be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setToDelete(null)}>Keep note</Button>
            <Button variant="destructive" onClick={confirmDelete}>Delete note</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
