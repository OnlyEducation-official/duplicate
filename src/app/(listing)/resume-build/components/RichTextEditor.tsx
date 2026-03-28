import { Button } from "@/components/ui/button";
import { Brain, LoaderCircle } from "lucide-react";
import React, { useContext, useState } from "react";
import {
  BtnBold,
  BtnBulletList,
  BtnItalic,
  BtnLink,
  BtnNumberedList,
  BtnStrikeThrough,
  BtnUnderline,
  Editor,
  EditorProvider,
  Separator,
  Toolbar,
  ContentEditableEvent,
} from "react-simple-wysiwyg";
import { ResumeInfoContext } from "../context/ResumeInfoContext";
import { AIChatSession } from "../service/Aimodel";
import { toast } from "sonner";

const PROMPT =
  "position title: {positionTitle}, Depending on the position title, give me 2-3 bullet points for my experience in the resume (Please do not add experience level and No JSON array), return just a single response";

interface RichTextEditorProps {
  onRichTextEditorChange: (value: string) => void;
  index: number;
  defaultValue?: string;
}

const RichTextEditor: React.FC<RichTextEditorProps> = ({
  onRichTextEditorChange,
  index,
  defaultValue = "",
}) => {
  const [value, setValue] = useState<string>(defaultValue);
  const { resumeInfo } = useContext<any>(ResumeInfoContext);
  const [loading, setLoading] = useState<boolean>(false);

  const handleEditorChange = (e: ContentEditableEvent) => {
    const newValue = e.target.value;
    setValue(newValue);
    onRichTextEditorChange(newValue);
  };

  const GenerateSummaryFromAI = async () => {
    const positionTitle = resumeInfo?.experience?.[index]?.title;
    if (!positionTitle) {
      toast("Please add a Position Title");
      return;
    }

    setLoading(true);
    const prompt = PROMPT.replace("{positionTitle}", positionTitle);

    try {
      const result = await AIChatSession.sendMessage(prompt);
      const resp = await result.response.text();
      const newValue = resp.replace("[", "").replace("]", "");
      setValue(newValue);
      onRichTextEditorChange(newValue);
    } catch (error) {
      console.error("Error fetching AI-generated summary:", error);
      toast("Failed to generate summary.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="flex justify-between my-2">
        <label className="text-sm font-medium text-gray-700">Summary</label>
        <Button
          variant="outline"
          size="sm"
          onClick={GenerateSummaryFromAI}
          disabled={loading}
          className="flex gap-2 border-primary text-primary border-pink-500 text-pink-600 hover:bg-pink-50"
        >
          {loading ? (
            <LoaderCircle className="animate-spin" />
          ) : (
            <>
              <Brain className="h-4 w-4" /> Generate from AI
            </>
          )}
        </Button>
      </div>
      <EditorProvider>
        <Editor value={value} onChange={handleEditorChange}>
          <Toolbar>
            <BtnBold />
            <BtnItalic />
            <BtnUnderline />
            <BtnStrikeThrough />
            <Separator />
            <BtnNumberedList />
            <BtnBulletList />
            <Separator />
            <BtnLink />
          </Toolbar>
        </Editor>
      </EditorProvider>
    </div>
  );
};

export default RichTextEditor;
