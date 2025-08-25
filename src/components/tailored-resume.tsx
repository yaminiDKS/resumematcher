'use client';

import { useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileDown, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

type TailoredResumeProps = {
  resumeText: string;
  fileName: string;
};

export function TailoredResume({ resumeText, fileName }: TailoredResumeProps) {
  const resumeContentRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleDownloadPdf = async () => {
    const input = resumeContentRef.current;
    if (!input) {
      toast({
        variant: "destructive",
        title: "Download Failed",
        description: "Could not find resume content to download.",
      });
      return;
    }

    toast({
      title: "Generating PDF...",
      description: "Your tailored resume is being prepared for download.",
    });

    try {
      const canvas = await html2canvas(input, {
        scale: 2,
        useCORS: true,
        backgroundColor: '#ffffff',
      });
      const imgData = canvas.toDataURL('image/png');
      
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'px',
        format: 'a4',
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      const canvasWidth = canvas.width;
      const canvasHeight = canvas.height;
      
      const ratio = canvasWidth / canvasHeight;
      let imgWidth = pdfWidth - 20; // with margin
      let imgHeight = imgWidth / ratio;

      let heightLeft = canvasHeight * (imgWidth/canvasWidth); // Rescaled height
      let position = 10; // top margin
      
      pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
      heightLeft -= (pdfHeight - 20);

      while (heightLeft > 0) {
        position = - (pdfHeight-20) + 10; // next page top margin
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= (pdfHeight-20);
      }
      
      pdf.save(fileName);

    } catch (error) {
      console.error("Failed to generate PDF:", error);
      toast({
        variant: "destructive",
        title: "Download Failed",
        description: "An error occurred while generating the PDF.",
      });
    }
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="flex items-center gap-2 text-2xl">
            <FileText className="w-6 h-6 text-primary" />
            Tailored Resume
          </CardTitle>
          <Button onClick={handleDownloadPdf} variant="outline">
            <FileDown className="mr-2 h-4 w-4" />
            Download PDF
          </Button>
        </div>
        <p className="text-muted-foreground">
          Here’s a version of your resume tailored with keywords from the job description.
        </p>
      </CardHeader>
      <CardContent>
        <div 
          id="resume-content"
          className="bg-white rounded-md border"
        >
          <div ref={resumeContentRef} className="p-8 max-w-none text-sm leading-relaxed">
            <pre className="whitespace-pre-wrap font-body">{resumeText}</pre>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
