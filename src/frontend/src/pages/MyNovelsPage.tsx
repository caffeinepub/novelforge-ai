import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetMyNovels } from '../hooks/useQueries';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Library, PenTool } from 'lucide-react';
import { Button } from '../components/ui/button';
import NovelCard from '../components/NovelCard';

export default function MyNovelsPage() {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();
  const { data: novels, isLoading } = useGetMyNovels();

  useEffect(() => {
    if (!identity) {
      navigate({ to: '/login' });
    }
  }, [identity, navigate]);

  if (!identity) {
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Library className="h-5 w-5 text-primary" />
              My Novel Library
            </CardTitle>
            <CardDescription>
              All your saved novels in one place
            </CardDescription>
          </CardHeader>
        </Card>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading your novels...</p>
          </div>
        ) : novels && novels.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {novels.map((novel) => (
              <NovelCard key={novel.id.toString()} novel={novel} />
            ))}
          </div>
        ) : (
          <Card>
            <CardContent className="py-12 text-center">
              <Library className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No novels yet</h3>
              <p className="text-muted-foreground mb-6">
                Start creating your first novel with AI assistance
              </p>
              <Button onClick={() => navigate({ to: '/generate' })} className="gap-2">
                <PenTool className="h-4 w-4" />
                Create Your First Novel
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
