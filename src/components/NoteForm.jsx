import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

// Used for both adding and editing. Props: initial values, submit handler, optional cancel handler.
export default function NoteForm({ initialTitle = "", initialContent = "", submitLabel = "Add note", onSubmit, onCancel }) {
  const [title, setTitle] = useState(initialTitle);
  const [content, setContent] = useState(initialContent);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return setError("Please enter a title.");
    setError("");
    setSaving(true);
    try {
      await onSubmit({ title: title.trim(), content: content.trim() });
      if (!onCancel) { setTitle(""); setContent(""); } // reset only the "add" form
    } catch {
      setError("Could not save the note. Please try again.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4" noValidate>
      <div className="space-y-2">
        <Label htmlFor={`title-${submitLabel}`}>Title</Label>
        <Input id={`title-${submitLabel}`} value={title} maxLength={120} placeholder="e.g. Database lab checklist"
          onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="space-y-2">
        <Label htmlFor={`content-${submitLabel}`}>Content</Label>
        <Textarea id={`content-${submitLabel}`} value={content} maxLength={5000} placeholder="Write your note here"
          onChange={(e) => setContent(e.target.value)} />
      </div>
      {error && <p className="text-sm text-destructive" role="alert">{error}</p>}
      <div className="flex gap-2">
        <Button type="submit" disabled={saving}>{saving ? "Saving…" : submitLabel}</Button>
        {onCancel && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}
