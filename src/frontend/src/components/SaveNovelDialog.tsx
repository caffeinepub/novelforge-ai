import { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from './ui/dialog';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Label } from './ui/label';
import { useSaveNovel } from '../hooks/useQueries';
import { toast } from 'sonner';

export default function SaveNovelDialog({
  content,
  defaultTitle,
  onClose,
}: {
  content: string;
  defaultTitle?: string;
  onClose: () => void;
}) {
  const [title, setTitle] = useState(defaultTitle || '');
  const saveNovel = useSaveNovel();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      toast.error('Please enter a title');
      return;
    }

    try {
      await saveNovel.mutateAsync({
        title: title.trim(),
        content,
        summary: '',
      });
      toast.success('Novel saved successfully!');
      onClose();
    } catch (error) {
      toast.error('Failed to save novel');
      console.error(error);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Save Novel</DialogTitle>
          <DialogDescription>Give your novel a title to save it to your library</DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Novel Title</Label>
            <Input
              id="title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter novel title"
              autoFocus
            />
          </div>
          <div className="flex gap-2 justify-end">
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" disabled={saveNovel.isPending}>
              {saveNovel.isPending ? 'Saving...' : 'Save Novel'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
