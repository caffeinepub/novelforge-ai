import { Link, useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from './ui/button';
import { BookOpen, PenTool, Library, LogIn, LogOut, Sparkles } from 'lucide-react';
import InstallPrompt from './InstallPrompt';
import { useQueryClient } from '@tanstack/react-query';

export default function Layout({ children }: { children: React.ReactNode }) {
  const { identity, login, clear, isLoggingIn } = useInternetIdentity();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const isAuthenticated = !!identity;

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
      navigate({ to: '/' });
    } else {
      try {
        await login();
      } catch (error: any) {
        console.error('Login error:', error);
        if (error.message === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-background via-background to-accent/5">
      <header className="border-b border-border/40 backdrop-blur-sm bg-background/80 sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="relative">
                <Sparkles className="h-8 w-8 text-primary transition-transform group-hover:scale-110" />
                <div className="absolute inset-0 blur-xl bg-primary/20 group-hover:bg-primary/30 transition-all"></div>
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-primary via-chart-1 to-chart-2 bg-clip-text text-transparent">
                NovelForge AI
              </span>
            </Link>

            <nav className="flex items-center gap-6">
              {isAuthenticated && (
                <>
                  <Link
                    to="/generate"
                    className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    <PenTool className="h-4 w-4" />
                    <span className="hidden sm:inline">Generate</span>
                  </Link>
                  <Link
                    to="/my-novels"
                    className="flex items-center gap-2 text-sm font-medium text-foreground/80 hover:text-foreground transition-colors"
                  >
                    <Library className="h-4 w-4" />
                    <span className="hidden sm:inline">My Novels</span>
                  </Link>
                </>
              )}
              <Button
                onClick={handleAuth}
                disabled={isLoggingIn}
                variant={isAuthenticated ? 'outline' : 'default'}
                size="sm"
                className="gap-2"
              >
                {isLoggingIn ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current"></div>
                    <span className="hidden sm:inline">Logging in...</span>
                  </>
                ) : isAuthenticated ? (
                  <>
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Logout</span>
                  </>
                ) : (
                  <>
                    <LogIn className="h-4 w-4" />
                    <span className="hidden sm:inline">Login</span>
                  </>
                )}
              </Button>
            </nav>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <InstallPrompt />
        {children}
      </main>

      <footer className="border-t border-border/40 bg-card/50 backdrop-blur-sm mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <BookOpen className="h-4 w-4" />
              <span>© {new Date().getFullYear()} NovelForge AI</span>
            </div>
            <div className="flex items-center gap-1">
              <span>Built with</span>
              <span className="text-red-500 animate-pulse">♥</span>
              <span>using</span>
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                  window.location.hostname
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-primary hover:underline"
              >
                caffeine.ai
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
