'use client';

import { useState } from 'react';
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarInset,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { useToast } from "@/hooks/use-toast";
import type { TailorResumeOutput } from '@/ai/flows/resume-tailoring';
import { tailorResume } from '@/ai/flows/resume-tailoring';
import type { InterviewPrepOutput } from '@/ai/flows/interview-prep';
import { generateInterviewQuestionsAndAnswers } from '@/ai/flows/interview-prep';
import { BrandLogo } from '@/components/icons';
import { Loader2, AlertCircle, Sparkles } from 'lucide-react';
import { JobReadinessReport } from '@/components/job-readiness-report';
import { TailoredResume } from '@/components/tailored-resume';
import { InterviewPrep } from '@/components/interview-prep';
import { Welcome } from '@/components/welcome';
import { LoadingState } from '@/components/loading-state';

type AnalysisResult = {
  tailored: TailorResumeOutput;
  interview: InterviewPrepOutput;
};

export default function Home() {
  const [resumeText, setResumeText] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleGenerate = async () => {
    if (!resumeText.trim() || !jobDescription.trim()) {
      toast({
        variant: "destructive",
        title: "Missing Information",
        description: "Please provide both your resume and a job description.",
      });
      return;
    }

    setIsLoading(true);
    setError(null);
    setAnalysisResult(null);

    try {
      const [tailoredResult, interviewResult] = await Promise.all([
        tailorResume({ resumeText, jobDescription }),
        generateInterviewQuestionsAndAnswers({ resume: resumeText, jobDescription }),
      ]);

      if (!tailoredResult || !interviewResult) {
        throw new Error("The AI failed to generate a response. Please try again.");
      }

      setAnalysisResult({ tailored: tailoredResult, interview: interviewResult });
    } catch (e: any) {
      console.error(e);
      const errorMessage = e.message || "An unexpected error occurred. Please check the console and try again.";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "Analysis Failed",
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader className="p-4">
          <div className="flex items-center gap-2">
            <BrandLogo className="w-8 h-8 text-primary" />
            <h1 className="text-xl font-semibold">ResumeRecruiter.AI</h1>
          </div>
          <p className="text-sm text-muted-foreground">
            Your AI-powered job application copilot.
          </p>
        </SidebarHeader>
        <SidebarContent className="p-4 pt-0 space-y-4">
          <div className="space-y-2">
            <Label htmlFor="resume">Your Resume</Label>
            <Textarea
              id="resume"
              placeholder="Paste your resume content here."
              value={resumeText}
              onChange={(e) => setResumeText(e.target.value)}
              className="h-48 min-h-[10rem]"
              disabled={isLoading}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="jd">Job Description</Label>
            <Textarea
              id="jd"
              placeholder="Paste the job description here."
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              className="h-48 min-h-[10rem]"
              disabled={isLoading}
            />
          </div>
          <Button onClick={handleGenerate} disabled={isLoading} className="w-full bg-primary hover:bg-primary/90">
            {isLoading ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Sparkles className="mr-2" />
            )}
            <span>{isLoading ? 'Analyzing...' : 'Generate & Tailor'}</span>
          </Button>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <main className="p-4 md:p-8 min-h-svh">
          <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold tracking-tight">Analysis Dashboard</h2>
              <SidebarTrigger className="md:hidden" />
          </div>
          <div className="mt-6">
            {isLoading && <LoadingState />}
            {error && !isLoading && (
              <Alert variant="destructive" className="max-w-2xl mx-auto">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}
            {!isLoading && !analysisResult && !error && <Welcome />}
            {analysisResult && !isLoading && (
              <div className="space-y-8">
                <JobReadinessReport
                  matchedSkills={analysisResult.tailored.matchedSkills}
                  missingSkills={analysisResult.tailored.missingSkills}
                />
                <TailoredResume
                  resumeText={analysisResult.tailored.tailoredResume}
                  fileName="Tailored_Resume.pdf"
                />
                <InterviewPrep
                  questionsAndAnswers={analysisResult.interview.questionsAndAnswers}
                />
              </div>
            )}
          </div>
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
