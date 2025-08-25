import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle, Trophy } from "lucide-react";

type JobReadinessReportProps = {
  matchedSkills: string[];
  missingSkills: string[];
};

export function JobReadinessReport({ matchedSkills, missingSkills }: JobReadinessReportProps) {
  const totalSkills = (matchedSkills?.length || 0) + (missingSkills?.length || 0);
  const matchPercentage = totalSkills > 0 ? Math.round(((matchedSkills?.length || 0) / totalSkills) * 100) : 0;
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <Trophy className="w-6 h-6 text-primary" />
          Job Readiness Report
        </CardTitle>
        <p className="text-muted-foreground">
          You match <span className="font-bold text-primary">{matchPercentage}%</span> of the skills required for this role.
        </p>
      </CardHeader>
      <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-primary">
            <CheckCircle2 className="w-5 h-5" />
            Skills Matched ({matchedSkills?.length || 0})
          </h3>
          <div className="flex flex-wrap gap-2">
            {matchedSkills && matchedSkills.length > 0 ? (
              matchedSkills.map((skill, index) => (
                <Badge key={index} variant="secondary">
                  {skill}
                </Badge>
              ))
            ) : (
              <p className="text-sm text-muted-foreground">No matched skills found from the job description.</p>
            )}
          </div>
        </div>
        <div>
          <h3 className="font-semibold text-lg mb-3 flex items-center gap-2 text-destructive">
            <XCircle className="w-5 h-5" />
            Skills Missing ({missingSkills?.length || 0})
          </h3>
          <div className="flex flex-wrap gap-2">
            {missingSkills && missingSkills.length > 0 ? (
              missingSkills.map((skill, index) => (
                <Badge key={index} variant="destructive">
                  {skill}
                </Badge>
              ))
            ) : (
               <p className="text-sm text-muted-foreground">Great news! It seems you have all the required skills.</p>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
