import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquareQuote } from "lucide-react";

type InterviewPrepProps = {
  questionsAndAnswers: {
    question: string;
    answer: string;
  }[];
};

export function InterviewPrep({ questionsAndAnswers }: InterviewPrepProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-2xl">
          <MessageSquareQuote className="w-6 h-6 text-primary" />
          Mock Interview Prep
        </CardTitle>
        <p className="text-muted-foreground">
          Practice with these potential questions based on the job and your resume.
        </p>
      </CardHeader>
      <CardContent>
        {questionsAndAnswers && questionsAndAnswers.length > 0 ? (
          <Accordion type="single" collapsible className="w-full">
            {questionsAndAnswers.map((qa, index) => (
              <AccordionItem key={index} value={`item-${index}`}>
                <AccordionTrigger className="text-left font-semibold hover:no-underline">
                  {qa.question}
                </AccordionTrigger>
                <AccordionContent>
                  <p className="text-muted-foreground whitespace-pre-line">{qa.answer}</p>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        ) : (
          <p className="text-sm text-muted-foreground text-center py-4">
            Could not generate interview questions. Please try again.
          </p>
        )}
      </CardContent>
    </Card>
  );
}
