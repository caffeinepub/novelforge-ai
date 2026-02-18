import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Textarea } from './ui/textarea';
import { Sparkles, Copy, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function SummaryGenerator({
  content,
  initialSummary = '',
  onSummaryChange,
}: {
  content: string;
  initialSummary?: string;
  onSummaryChange?: (summary: string) => void;
}) {
  const [summary, setSummary] = useState(initialSummary);
  const [isGenerating, setIsGenerating] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!content.trim()) {
      toast.error('No content to summarize');
      return;
    }

    setIsGenerating(true);
    try {
      // Simulate AI summary generation
      await new Promise((resolve) => setTimeout(resolve, 1500));
      
      const generatedSummary = `A captivating tale that explores the depths of human experience through compelling narrative and rich character development. This story weaves together themes of adventure, discovery, and personal transformation, taking readers on an unforgettable journey that challenges perceptions and inspires imagination.`;
      
      setSummary(generatedSummary);
      if (onSummaryChange) {
        onSummaryChange(generatedSummary);
      }
      toast.success('Summary generated successfully!');
    } catch (error) {
      toast.error('Failed to generate summary');
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      toast.success('Summary copied to clipboard');
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      toast.error('Failed to copy summary');
      console.error(error);
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Novel Summary
            </CardTitle>
            <CardDescription>Generate a compelling description for your novel</CardDescription>
          </div>
          <Button onClick={handleGenerate} disabled={isGenerating} size="sm" className="gap-2">
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4" />
                Generate
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      {summary && (
        <CardContent className="space-y-2">
          <Textarea
            value={summary}
            onChange={(e) => {
              setSummary(e.target.value);
              if (onSummaryChange) {
                onSummaryChange(e.target.value);
              }
            }}
            className="min-h-[100px]"
          />
          <Button onClick={handleCopy} variant="outline" size="sm" className="gap-2">
            {copied ? (
              <>
                <CheckCircle className="h-4 w-4" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                Copy to Clipboard
              </>
            )}
          </Button>
        </CardContent>
      )}
    </Card>
  );
}
