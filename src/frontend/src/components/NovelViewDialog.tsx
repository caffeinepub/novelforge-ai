import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './ui/dialog';
import { Textarea } from './ui/textarea';
import { Button } from './ui/button';
import { Save, X } from 'lucide-react';
import { useSaveNovel } from '../hooks/useQueries';
import { toast } from 'sonner';
import type { Novel } from '../backend';
import ExportButtons from './ExportButtons';
import SummaryGenerator from './SummaryGenerator';

export default function NovelViewDialog({ novel, onClose }: { novel: Novel; onClose: () => void }) {
  const [content, setContent] = useState(novel.content);
  const [summary, setSummary] = useState(novel.summary);
  const saveNovel = useSaveNovel();

  const handleSave = async () => {
    try {
      await saveNovel.mutateAsync({
        title: novel.title,
        content,
        summary,
      });
      toast.success('Novel updated successfully');
      onClose();
    } catch (error) {
      toast.error('Failed to update novel');
      console.error(error);
    }
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] flex flex-col">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle>{novel.title}</DialogTitle>
            <div className="flex gap-2">
              <ExportButtons content={content} title={novel.title} />
              <Button variant="outline" size="sm" onClick={handleSave} disabled={saveNovel.isPending} className="gap-2">
                <Save className="h-4 w-4" />
                {saveNovel.isPending ? 'Saving...' : 'Save'}
              </Button>
              <Button variant="ghost" size="sm" onClick={onClose}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </DialogHeader>
        <div className="flex-1 overflow-y-auto space-y-4">
          <Textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            className="min-h-[400px] font-serif text-base leading-relaxed"
          />
          <SummaryGenerator content={content} initialSummary={summary} onSummaryChange={setSummary} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
