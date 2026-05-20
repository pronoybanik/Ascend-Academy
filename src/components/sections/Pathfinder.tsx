
'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Loader2, Sparkles, BrainCircuit, GraduationCap, CheckCircle2 } from 'lucide-react';
import { aiPathfindRecommendation, type AIPathfindRecommendationOutput } from '@/ai/flows/ai-pathfind-recommendation';
import { Badge } from '@/components/ui/badge';

export function Pathfinder() {
  const [skills, setSkills] = useState('');
  const [careerGoals, setCareerGoals] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<AIPathfindRecommendationOutput | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      const recommendation = await aiPathfindRecommendation({ skills, careerGoals });
      setResult(recommendation);
    } catch (error) {
      console.error('Failed to get recommendation:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section id="pathfinder" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <Badge className="mb-4 bg-secondary/10 text-secondary hover:bg-secondary/20 transition-colors py-1 px-3">
            <Sparkles size={14} className="mr-2" />
            AI-Powered Advisor
          </Badge>
          <h2 className="font-headline text-4xl font-bold text-primary mb-6">Find Your Learning Path</h2>
          <p className="text-lg text-muted-foreground font-body">
            Not sure where to start? Tell us about your current knowledge and where you want to go. Our AI advisor will recommend the perfect track for you.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start max-w-6xl mx-auto">
          <Card className="shadow-xl border-t-4 border-t-primary">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <BrainCircuit className="text-primary" />
                Assessment Form
              </CardTitle>
              <CardDescription>Provide some details about yourself</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-2">
                  <Label htmlFor="skills" className="text-base font-semibold">Your Current Skills</Label>
                  <Textarea
                    id="skills"
                    placeholder="e.g. Basic HTML, some spreadsheet knowledge, interest in design..."
                    className="min-h-[120px] focus:ring-secondary"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="goals" className="text-base font-semibold">Career Aspirations</Label>
                  <Textarea
                    id="goals"
                    placeholder="e.g. I want to become a frontend developer or lead a data team..."
                    className="min-h-[120px] focus:ring-secondary"
                    value={careerGoals}
                    onChange={(e) => setCareerGoals(e.target.value)}
                    required
                  />
                </div>
                <Button 
                  type="submit" 
                  className="w-full h-12 text-lg font-semibold" 
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Analyzing Your Potential...
                    </>
                  ) : (
                    'Get My Custom Path'
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          <div className="relative">
            {!result && !isLoading ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-12 border-2 border-dashed rounded-3xl opacity-60">
                <GraduationCap size={64} className="text-muted-foreground mb-4" />
                <h3 className="text-xl font-headline font-bold mb-2">Recommendation Pending</h3>
                <p>Complete the form to see your tailored learning strategy.</p>
              </div>
            ) : isLoading ? (
              <div className="h-full flex flex-col items-center justify-center p-12 space-y-6">
                <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 rounded-full blur-xl animate-pulse"></div>
                  <BrainCircuit size={80} className="text-primary animate-pulse" />
                </div>
                <div className="w-full max-w-xs h-2 bg-muted rounded-full overflow-hidden">
                  <div className="h-full bg-secondary animate-[loading_2s_ease-in-out_infinite]"></div>
                </div>
                <p className="text-lg font-medium animate-pulse">Scanning curriculums...</p>
              </div>
            ) : (
              <Card className="shadow-2xl border-2 border-secondary overflow-hidden animate-fade-in-up">
                <div className="bg-secondary p-6 text-secondary-foreground">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle2 size={24} />
                    <span className="font-bold uppercase tracking-wider text-sm">Recommended Level</span>
                  </div>
                  <h3 className="text-3xl font-headline font-bold">{result.recommendedTrack} Track</h3>
                </div>
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-4">
                    <h4 className="font-bold text-primary text-xl">Advisor's Reasoning:</h4>
                    <p className="text-muted-foreground leading-relaxed italic">
                      "{result.reasoning}"
                    </p>
                  </div>
                  <div className="pt-6 border-t">
                    <Button variant="outline" className="w-full h-12" onClick={() => setResult(null)}>
                      Start Over
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
