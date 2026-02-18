import { useState, useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Sparkles, Save, Download, FileText, CheckCircle } from 'lucide-react';
import { toast } from 'sonner';
import SaveNovelDialog from '../components/SaveNovelDialog';
import ExportButtons from '../components/ExportButtons';
import SummaryGenerator from '../components/SummaryGenerator';
import GrammarChecker from '../components/GrammarChecker';

export default function NovelGeneratorPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const [prompt, setPrompt] = useState('');
  const [content, setContent] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showGrammarChecker, setShowGrammarChecker] = useState(false);

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/login' });
    }
  }, [identity, navigate]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt');
      return;
    }

    setIsGenerating(true);
    try {
      // Simulate AI generation (in production, this would call an AI API)
      await new Promise((resolve) => setTimeout(resolve, 2000));
      
      const generatedContent = `# ${prompt}\n\nChapter 1: The Beginning\n\nIn a world where imagination meets reality, our story begins with a simple idea: ${prompt}. The protagonist, a character shaped by destiny and choice, embarks on a journey that will challenge everything they know.\n\nThe morning sun cast long shadows across the ancient cobblestones as our hero stepped into the unknown. Each footfall echoed with purpose, each breath carried the weight of decisions yet to be made.\n\nAs the day unfolded, mysteries revealed themselves like petals of a flower opening to the dawn. Questions arose: What drives us forward? What holds us back? And in the end, what defines who we truly are?\n\nThe journey had only just begun, but already the path ahead shimmered with possibility. Every choice would matter. Every moment would count. And in the tapestry of this tale, every thread would weave together to create something extraordinary.\n\nChapter 2: The Challenge\n\nDays turned into weeks as our protagonist delved deeper into their quest. Obstacles emerged, testing resolve and determination. But with each challenge came growth, with each setback came wisdom.\n\nThe world around them transformed, revealing layers of complexity previously unseen. Allies appeared from unexpected places, and adversaries proved more nuanced than first impressions suggested.\n\nIn quiet moments of reflection, the true nature of the journey became clear: this was not merely a physical adventure, but a transformation of the soul itself.\n\nChapter 3: The Resolution\n\nAs the final chapter approached, all the pieces fell into place. The lessons learned, the battles fought, the friendships forged—all led to this moment of truth.\n\nOur hero stood at the precipice of destiny, armed not with weapons but with understanding. The resolution came not through force but through wisdom, not through conquest but through compassion.\n\nAnd as the story drew to its close, one truth remained: every ending is but a new beginning, every conclusion a fresh start. The tale may end, but the impact endures, rippling outward through time and space, touching lives and inspiring dreams.\n\nThe End... or is it just the beginning?`;
      
      setContent(generatedContent);
      toast.success('Novel generated successfully!');
    } catch (error) {
      toast.error('Failed to generate novel');
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  if (!identity) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-5xl mx-auto space-y-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-5 w-5 text-primary" />
              Generate Your Novel
            </CardTitle>
            <CardDescription>
              Describe your novel idea and let AI bring it to life
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="prompt">Novel Prompt</Label>
              <Textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Example: A detective in a futuristic city solves crimes using AI and quantum computing..."
                className="min-h-[100px]"
              />
            </div>
            <Button onClick={handleGenerate} disabled={isGenerating} className="gap-2">
              {isGenerating ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="h-4 w-4" />
                  Generate Novel
                </>
              )}
            </Button>
          </CardContent>
        </Card>

        {content && (
          <>
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Your Novel</CardTitle>
                    <CardDescription>Edit and refine your generated content</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowGrammarChecker(!showGrammarChecker)}
                      className="gap-2"
                    >
                      <CheckCircle className="h-4 w-4" />
                      {showGrammarChecker ? 'Hide' : 'Check'} Grammar
                    </Button>
                    <Button variant="outline" size="sm" onClick={() => setShowSaveDialog(true)} className="gap-2">
                      <Save className="h-4 w-4" />
                      Save
                    </Button>
                    <ExportButtons content={content} title={prompt || 'My Novel'} />
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {showGrammarChecker ? (
                  <GrammarChecker content={content} onContentChange={setContent} />
                ) : (
                  <Textarea
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    className="min-h-[500px] font-serif text-base leading-relaxed"
                  />
                )}
              </CardContent>
            </Card>

            <SummaryGenerator content={content} />
          </>
        )}
      </div>

      {showSaveDialog && (
        <SaveNovelDialog
          content={content}
          defaultTitle={prompt}
          onClose={() => setShowSaveDialog(false)}
        />
      )}
    </div>
  );
}
