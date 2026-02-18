import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { BookOpen, Trash2, Download } from 'lucide-react';
import { useDeleteNovel } from '../hooks/useQueries';
import { toast } from 'sonner';
import type { Novel } from '../backend';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';
import NovelViewDialog from './NovelViewDialog';
import ExportButtons from './ExportButtons';

export default function NovelCard({ novel }: { novel: Novel }) {
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showViewDialog, setShowViewDialog] = useState(false);
  const deleteNovel = useDeleteNovel();

  const handleDelete = async () => {
    try {
      await deleteNovel.mutateAsync(novel.id);
      toast.success('Novel deleted successfully');
      setShowDeleteDialog(false);
    } catch (error) {
      toast.error('Failed to delete novel');
      console.error(error);
    }
  };

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <CardTitle className="line-clamp-1">{novel.title}</CardTitle>
          <CardDescription className="line-clamp-2">{novel.summary || 'No summary available'}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={() => setShowViewDialog(true)} className="gap-2 flex-1">
              <BookOpen className="h-4 w-4" />
              Open
            </Button>
            <ExportButtons content={novel.content} title={novel.title} iconOnly />
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowDeleteDialog(true)}
              className="text-destructive hover:text-destructive"
            >
              <Trash2 className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Novel?</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{novel.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete} className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {showViewDialog && <NovelViewDialog novel={novel} onClose={() => setShowViewDialog(false)} />}
    </>
  );
}
