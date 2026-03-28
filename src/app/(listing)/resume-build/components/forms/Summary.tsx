import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import React, { useContext, useEffect, useState } from "react";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import { toast } from "sonner";
import { Brain, Sparkles, Copy, MessageSquare } from "lucide-react";
import { AIChatSession } from "../../service/Aimodel";
import { Textarea } from "@headlessui/react";

const CHAR_LIMIT = 400;
const MIN_CHARS = 50;

const prompt =
  "give a 3-4 line small paragraph of {jobTitle} for my resume, return just a single response";

const Summary: React.FC = () => {
  const { resumeInfo, setResumeInfo } = useContext(ResumeInfoContext);
  const [aiGeneratedSummary, setAiGeneratedSummary] = useState<string | null>(
    null
  );
  const [summary, setSummary] = useState<string>(resumeInfo?.summery || "");
  const [isGenerating, setIsGenerating] = useState(false);
  const [charCount, setCharCount] = useState(0);

  useEffect(() => {
    // Fix: Call setResumeInfo directly with the new object instead of passing a function
    setResumeInfo({ ...resumeInfo, summery: summary });
    setCharCount(summary.length);
  }, [summary, setResumeInfo, resumeInfo]);

  const GenerateSummaryFromAI = async () => {
    try {
      setIsGenerating(true);
      const PROMPT = prompt.replace("{jobTitle}", resumeInfo?.jobTitle || "");
      const result = await AIChatSession.sendMessage(PROMPT);
      const generatedText = await result.response.text();
      setAiGeneratedSummary(generatedText);
      toast.success("AI summary generated!", {
        duration: 2000,
      });
    } catch (error) {
      toast.error("Failed to generate summary. Please try again.", {
        duration: 3000,
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const applySuggestion = () => {
    if (aiGeneratedSummary) {
      setSummary(aiGeneratedSummary);
      toast.success("AI suggestion applied!", {
        duration: 2000,
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto">
      <Card className="mt-8 transform transition-all duration-300 shadow-lg hover:shadow-xl border-t-4 border-t-purple-500">
        <CardHeader className="space-y-1 bg-gradient-to-r from-purple-50 to-blue-50 rounded-t-lg p-5">
          <CardTitle className="flex items-center gap-2 text-xl bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            <Sparkles className="h-5 w-5 text-purple-500" />
            Professional Summary
          </CardTitle>
          <CardDescription className="text-purple-600">
            Craft a compelling professional summary that highlights your
            expertise
          </CardDescription>
        </CardHeader>
        <CardContent className="p-6 space-y-6">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <label
                htmlFor="summary"
                className="text-sm font-medium text-gray-700 flex items-center gap-2"
              >
                <MessageSquare className="h-4 w-4 text-purple-500" />
                Write your professional summary
              </label>
              <Button
                size="sm"
                variant="outline"
                type="button"
                className="border-purple-500 text-purple-600 hover:bg-purple-50 transition-colors duration-200"
                onClick={GenerateSummaryFromAI}
                disabled={isGenerating}
              >
                <Brain className="h-4 w-4 mr-2" />
                {isGenerating ? "Generating..." : "Generate with AI"}
              </Button>
            </div>

            <div className="relative group">
              <Textarea
                id="summary"
                value={summary}
                required
                placeholder="Describe your professional background and key achievements..."
                className="min-h-[160px] w-full resize-none rounded-md border border-gray-200 p-3 focus:border-purple-500 focus:ring-2 focus:ring-purple-500/20 hover:border-gray-300 transition-all duration-200"
                onChange={(e) => setSummary(e.target.value)}
              />
              <div className="absolute inset-0 border border-transparent group-hover:border-purple-500/10 pointer-events-none rounded-md transition-all duration-200" />
            </div>

            <div className="flex justify-end">
              <span
                className={`text-sm ${
                  charCount > CHAR_LIMIT ? "text-red-500" : "text-gray-500"
                }`}
              >
                {charCount}/{CHAR_LIMIT} characters
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {aiGeneratedSummary && (
        <Card className="mt-4 transform transition-all duration-300 hover:shadow-lg border border-purple-100">
          <CardHeader className="bg-gradient-to-r from-purple-50/50 to-blue-50/50">
            <CardTitle className="text-lg font-semibold text-purple-700 flex items-center gap-2">
              <Brain className="h-5 w-5 text-purple-500" />
              AI Suggestion
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <Alert className="bg-gradient-to-r from-purple-50/30 to-blue-50/30 border-purple-100">
              <AlertDescription className="text-sm text-gray-700">
                {aiGeneratedSummary}
              </AlertDescription>
            </Alert>
            <div className="mt-4 flex gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={applySuggestion}
                className="w-full sm:w-auto border-purple-500 text-purple-600 hover:bg-purple-50 transition-colors duration-200"
              >
                <Copy className="h-4 w-4 mr-2" />
                Apply Suggestion
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
};

export default Summary;