import { Pencil, Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import NoteForm from "@/components/NoteForm";
import { formatDate } from "@/lib/utils";

export default function NoteItem({ note, isEditing, onEdit, onCancelEdit, onSave, onDelete }) {
  if (isEditing) {
    return (
      <Card>
        <CardHeader><CardTitle>Edit note</CardTitle></CardHeader>
        <CardContent>
          <NoteForm
            initialTitle={note.title}
            initialContent={note.content}
            submitLabel="Save changes"
            onSubmit={(data) => onSave(note.id, data)}
            onCancel={onCancelEdit}
          />
        </CardContent>
      </Card>
    );
  }
  return (
    <Card>
      <CardHeader className="flex-row items-start justify-between gap-3 space-y-0">
        <div className="min-w-0">
          <CardTitle className="break-words">{note.title}</CardTitle>
          <CardDescription>{formatDate(note.createdAt)}</CardDescription>
        </div>
        <div className="flex shrink-0 gap-1">
          <Button variant="ghost" size="icon" onClick={() => onEdit(note.id)} aria-label={`Edit ${note.title}`}>
            <Pencil className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="icon" onClick={() => onDelete(note)} aria-label={`Delete ${note.title}`}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <p className="whitespace-pre-wrap break-words text-sm">{note.content || <span className="text-muted-foreground">No content.</span>}</p>
      </CardContent>
    </Card>
  );
}
