import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BrandLogo } from "@/components/icons";
import { FileText, Briefcase, BrainCircuit } from "lucide-react";

export function Welcome() {
  return (
    <div className="flex flex-col items-center justify-center text-center">
      <Card className="max-w-3xl w-full border-dashed shadow-none">
        <CardHeader>
          <div className="flex flex-col items-center justify-center space-y-4">
            <div className="p-4 bg-primary/10 rounded-full">
                <BrandLogo className="w-16 h-16 text-primary" />
            </div>
            <CardTitle className="text-3xl font-bold">Welcome to ResumeRecruiter.AI</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <p className="text-muted-foreground text-lg">
            Get started by providing your resume and a job description in the sidebar.
            <br/>
            Our AI will help you tailor your application and prepare for your interview.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4">
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 bg-primary/10 rounded-full">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Analyze Resume</h3>
              <p className="text-sm text-muted-foreground">Extract your skills and experience.</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 bg-primary/10 rounded-full">
                <Briefcase className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Scan Job Description</h3>
              <p className="text-sm text-muted-foreground">Identify key requirements and keywords.</p>
            </div>
            <div className="flex flex-col items-center space-y-2">
              <div className="p-3 bg-primary/10 rounded-full">
                <BrainCircuit className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold text-lg">Generate Insights</h3>
              <p className="text-sm text-muted-foreground">Get a tailored resume and interview prep.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
