import IdeaInput from '@/components/IdeaInput';
import { Sparkles, Zap, BarChart3, Layers } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-primary/10 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-blue-500/10 blur-[120px]" />
      </div>

      <div className="container mx-auto px-4 py-24 relative">
        {/* Hero Section */}
        <div className="text-center max-w-4xl mx-auto mb-20 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 backdrop-blur-sm border border-border text-sm font-medium text-muted-foreground animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <Sparkles className="w-4 h-4 text-primary" />
            <span>AI-Powered Startup Generation</span>
          </div>

          <h1 className="text-6xl md:text-7xl font-bold tracking-tight text-foreground animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-100">
            Build your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-600">dream startup</span> in seconds.
          </h1>

          <p className="text-xl text-muted-foreground max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            Transform a simple idea into a comprehensive investor-ready package.
            Pitch decks, architecture, market research, and more—instantly.
          </p>
        </div>

        {/* Input Section */}
        <div className="max-w-3xl mx-auto mb-32 animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-300">
          <IdeaInput />
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <FeatureCard
            icon={<Layers className="w-8 h-8 text-blue-500" />}
            title="Full Architecture"
            description="Get detailed system diagrams, database schemas, and tech stack recommendations."
            delay={400}
          />
          <FeatureCard
            icon={<BarChart3 className="w-8 h-8 text-indigo-500" />}
            title="Market Analysis"
            description="Deep dive into TAM, SAM, SOM, and competitor landscape with real-time data."
            delay={500}
          />
          <FeatureCard
            icon={<Zap className="w-8 h-8 text-amber-500" />}
            title="Pitch Ready"
            description="Generate an 8-slide investor deck exported to PDF, ready for your first meeting."
            delay={600}
          />
        </div>
      </div>
    </main>
  );
}

function FeatureCard({ icon, title, description, delay }: { icon: React.ReactNode; title: string; description: string; delay: number }) {
  return (
    <div
      className="group p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 animate-in fade-in slide-in-from-bottom-8 fill-mode-backwards"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="mb-6 p-4 rounded-xl bg-secondary/50 w-fit group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-3 text-card-foreground">{title}</h3>
      <p className="text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
