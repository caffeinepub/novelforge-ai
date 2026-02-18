import { Link } from '@tanstack/react-router';
import { Button } from '../components/ui/button';
import { PenTool, BookOpen, Download, Sparkles, CheckCircle } from 'lucide-react';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function HomePage() {
  const { identity, login, isLoggingIn } = useInternetIdentity();
  const isAuthenticated = !!identity;

  const handleGetStarted = async () => {
    if (!isAuthenticated) {
      try {
        await login();
      } catch (error) {
        console.error('Login error:', error);
      }
    }
  };

  return (
    <div className="relative">
      {/* Hero Section */}
      <section
        className="relative py-20 sm:py-32 overflow-hidden"
        style={{
          backgroundImage: 'url(/assets/generated/hero-bg.dim_1920x1080.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/95 via-background/90 to-background"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Sparkles className="h-4 w-4" />
              <span>AI-Powered Novel Writing</span>
            </div>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground via-primary to-chart-1 bg-clip-text text-transparent leading-tight">
              Transform Your Ideas Into Captivating Novels
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground mb-8 leading-relaxed">
              Harness the power of AI to write, edit, and perfect your stories. From initial prompt to
              polished manuscript, NovelForge AI is your creative companion.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              {isAuthenticated ? (
                <Link to="/generate">
                  <Button size="lg" className="gap-2 text-lg px-8">
                    <PenTool className="h-5 w-5" />
                    Start Writing
                  </Button>
                </Link>
              ) : (
                <Button size="lg" onClick={handleGetStarted} disabled={isLoggingIn} className="gap-2 text-lg px-8">
                  {isLoggingIn ? (
                    <>
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current"></div>
                      Logging in...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Get Started Free
                    </>
                  )}
                </Button>
              )}
              {isAuthenticated && (
                <Link to="/my-novels">
                  <Button size="lg" variant="outline" className="gap-2 text-lg px-8">
                    <BookOpen className="h-5 w-5" />
                    My Novels
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Everything You Need to Write</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional writing tools powered by AI, completely free to use
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <FeatureCard
              icon={<Sparkles className="h-8 w-8" />}
              title="AI Novel Generation"
              description="Transform simple prompts into full-length novels with advanced AI technology"
            />
            <FeatureCard
              icon={<CheckCircle className="h-8 w-8" />}
              title="Grammar & Spelling"
              description="Built-in checker to polish your prose and catch errors automatically"
            />
            <FeatureCard
              icon={<Download className="h-8 w-8" />}
              title="Export to PDF & EPUB"
              description="Download your finished novels in professional formats ready for publishing"
            />
            <FeatureCard
              icon={<BookOpen className="h-8 w-8" />}
              title="Novel Library"
              description="Store and organize all your works in one secure, accessible place"
            />
            <FeatureCard
              icon={<PenTool className="h-8 w-8" />}
              title="Smart Editing"
              description="Edit and refine your generated content with an intuitive editor"
            />
            <FeatureCard
              icon={<Sparkles className="h-8 w-8" />}
              title="Auto Summaries"
              description="Generate compelling descriptions and summaries for your novels instantly"
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center bg-gradient-to-br from-primary/10 via-chart-1/10 to-chart-2/10 rounded-2xl p-12 border border-primary/20">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Write Your Masterpiece?</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Join writers who are bringing their stories to life with AI assistance
            </p>
            {!isAuthenticated && (
              <Button size="lg" onClick={handleGetStarted} disabled={isLoggingIn} className="gap-2 text-lg px-8">
                {isLoggingIn ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-current"></div>
                    Logging in...
                  </>
                ) : (
                  <>
                    <Sparkles className="h-5 w-5" />
                    Start Writing for Free
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-card border border-border rounded-xl p-6 hover:shadow-lg transition-shadow">
      <div className="text-primary mb-4">{icon}</div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-muted-foreground">{description}</p>
    </div>
  );
}
