import { useState, useEffect } from 'react';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Info } from 'lucide-react';

interface GrammarError {
  index: number;
  length: number;
  message: string;
  suggestions: string[];
}

export default function GrammarChecker({
  content,
  onContentChange,
}: {
  content: string;
  onContentChange: (content: string) => void;
}) {
  const [errors, setErrors] = useState<GrammarError[]>([]);
  const [isChecking, setIsChecking] = useState(false);

  useEffect(() => {
    const checkGrammar = async () => {
      setIsChecking(true);
      // Simulate grammar checking
      await new Promise((resolve) => setTimeout(resolve, 1000));
      
      // Mock errors for demonstration
      const mockErrors: GrammarError[] = [];
      const words = content.split(' ');
      
      // Find some common patterns to flag
      words.forEach((word, idx) => {
        const position = content.indexOf(word, idx > 0 ? content.indexOf(words[idx - 1]) + words[idx - 1].length : 0);
        
        if (word.toLowerCase() === 'teh') {
          mockErrors.push({
            index: position,
            length: word.length,
            message: 'Possible spelling error',
            suggestions: ['the'],
          });
        }
      });
      
      setErrors(mockErrors);
      setIsChecking(false);
    };

    if (content) {
      checkGrammar();
    }
  }, [content]);

  return (
    <div className="space-y-4">
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription className="text-sm">
          {isChecking ? (
            'Checking grammar and spelling...'
          ) : errors.length > 0 ? (
            <>Found {errors.length} potential issue{errors.length !== 1 ? 's' : ''}</>
          ) : (
            'No grammar or spelling issues detected'
          )}
        </AlertDescription>
      </Alert>

      {errors.length > 0 && (
        <div className="space-y-2">
          {errors.map((error, idx) => (
            <div key={idx} className="flex items-start gap-2 p-2 bg-muted rounded-md">
              <Badge variant="outline" className="text-xs">
                Error
              </Badge>
              <div className="flex-1 text-sm">
                <p className="font-medium">{error.message}</p>
                {error.suggestions.length > 0 && (
                  <p className="text-muted-foreground">
                    Suggestions: {error.suggestions.join(', ')}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Textarea
        value={content}
        onChange={(e) => onContentChange(e.target.value)}
        className="min-h-[500px] font-serif text-base leading-relaxed"
      />
    </div>
  );
}
