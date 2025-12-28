'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Sparkles, Loader2, ArrowRight } from 'lucide-react';

export default function IdeaInput() {
  const [idea, setIdea] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const router = useRouter();

  const handleGenerate = async () => {
    if (!idea.trim()) return;
    setIsGenerating(true);

    try {
      const res = await fetch('/api/generateArtifacts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea }),
      });

      let data;
      try {
        data = await res.json();
      } catch (e) {
        console.error('Failed to parse API response JSON:', e);
        throw new Error(`API returned invalid JSON (Status: ${res.status})`);
      }

      if (!res.ok) {
        console.error('API Error Response:', data);
        throw new Error(data.error || `Generation failed with status ${res.status}`);
      }

      sessionStorage.setItem(`idea-${data.id}`, JSON.stringify({ ...data.artifacts, notionPageId: data.notionPageId }));
      router.push(`/idea/${data.id}`);
    } catch (error: any) {
      console.error('Generation Error:', error);
      alert(`Failed to generate artifacts: ${error.message}. Please try again.`);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="relative group">
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
      <div className="relative bg-card rounded-2xl p-8 border border-border shadow-2xl">
        <div className="flex flex-col gap-6">
          <div className="relative">
            <textarea
              value={idea}
              onChange={(e) => setIdea(e.target.value)}
              placeholder="Describe your startup idea... (e.g., 'AI-powered fitness app for busy professionals')"
              className="w-full h-48 p-6 text-lg bg-secondary/30 rounded-xl border-2 border-transparent focus:border-primary/20 focus:bg-background focus:ring-0 transition-all resize-none placeholder:text-muted-foreground/50 text-foreground"
              disabled={isGenerating}
            />
            <div className="absolute bottom-4 right-4 text-xs text-muted-foreground/50 font-medium">
              Powered by Gemini 1.5 Pro
            </div>
          </div>

          <div className="flex items-center justify-between pt-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Sparkles className="w-4 h-4 text-amber-500" />
              <span>Generates 10+ artifacts instantly</span>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!idea.trim() || isGenerating}
              className="group/btn relative overflow-hidden px-8 py-4 bg-primary text-primary-foreground rounded-xl font-semibold flex items-center gap-3 hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-primary/25 hover:-translate-y-0.5"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-200%] group-hover/btn:translate-x-[200%] transition-transform duration-1000" />
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Building Startup...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Launch Idea</span>
                  <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
