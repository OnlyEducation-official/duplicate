import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import React, { useContext, useEffect, useState } from "react";
import RichTextEditor from "../RichTextEditor";
import { ResumeInfoContext } from "../../context/ResumeInfoContext";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Scroll } from "lucide-react";

// Define the interface for a single experience entry
interface ExperienceEntry {
  title: string;
  companyName: string;
  city: string;
  state: string;
  startDate: string;
  endDate: string;
  workSummary: string;
  isPresent?: boolean;
  [key: string]: string | boolean | undefined; // Index signature for dynamic property access
}

// Define the ResumeInfo type
interface ResumeInfoType {
  experience?: ExperienceEntry[];
  [key: string]: any;
}

// Define the context type
interface ResumeInfoContextType {
  resumeInfo: ResumeInfoType;
  setResumeInfo: React.Dispatch<React.SetStateAction<ResumeInfoType>>;
}

// Define the initial form field state
const formField: ExperienceEntry = {
  title: "",
  companyName: "",
  city: "",
  state: "",
  startDate: "",
  endDate: "",
  workSummary: "",
  isPresent: false,
};

const Experience = () => {
  const [experienceList, setExperienceList] = useState<ExperienceEntry[]>([
    formField,
  ]);
  const { resumeInfo, setResumeInfo } = useContext(
    ResumeInfoContext
  ) as ResumeInfoContextType;

  useEffect(() => {
    if (resumeInfo?.experience && resumeInfo.experience.length > 0) {
      setExperienceList(resumeInfo.experience);
    }
  }, []);

  const handleChange = (
    index: number,
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newEntries = [...experienceList];
    const { name, value } = event.target;
    newEntries[index] = {
      ...newEntries[index],
      [name]: value,
    };
    setExperienceList(newEntries);
  };

  const handlePresentToggle = (index: number) => {
    const newEntries = [...experienceList];
    newEntries[index] = {
      ...newEntries[index],
      isPresent: !newEntries[index].isPresent,
      endDate: !newEntries[index].isPresent ? "Present" : "",
    };
    setExperienceList(newEntries);
  };

  const AddNewExperience = () => {
    setExperienceList([...experienceList, { ...formField }]);
  };

  const RemoveExperience = () => {
    if (experienceList.length > 1) {
      setExperienceList(experienceList.slice(0, -1));
    }
  };

  const handleRichTextEditor = (
    value: string,
    name: keyof ExperienceEntry,
    index: number
  ) => {
    const newEntries = [...experienceList];
    newEntries[index] = {
      ...newEntries[index],
      [name]: value,
    };
    setExperienceList(newEntries);
  };

  useEffect(() => {
    setResumeInfo({
      ...resumeInfo,
      experience: experienceList,
    });
  }, [experienceList, resumeInfo, setResumeInfo]);

  return (
    <Card className="w-full mt-10 transform transition-all duration-300 shadow-lg hover:shadow-xl border-t-4 border-t-pink-500">
      <CardHeader className="space-y-1 bg-gradient-to-r from-pink-50 to-red-50 rounded-t-lg p-5">
        <CardTitle className="flex items-center gap-2 text-xl bg-gradient-to-r from-pink-600 to-red-600 bg-clip-text text-transparent">
          <Scroll className="h-5 w-5 text-pink-500" />
          Professional Experience
        </CardTitle>
        <CardDescription className="text-pink-600">
          Add your previous job experience
        </CardDescription>
      </CardHeader>
      <CardContent className="p-6 bg-white">
        <div>
          {experienceList.map((item, index) => (
            <div key={index}>
              <div className="grid grid-cols-2 gap-3 border p-3 my-5 rounded-lg">
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Position Title
                  </label>
                  <Input
                    value={item.title}
                    name="title"
                    onChange={(event) => handleChange(index, event)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Company Name
                  </label>
                  <Input
                    value={item.companyName}
                    name="companyName"
                    onChange={(event) => handleChange(index, event)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    City
                  </label>
                  <Input
                    value={item.city}
                    name="city"
                    onChange={(event) => handleChange(index, event)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    State
                  </label>
                  <Input
                    value={item.state}
                    name="state"
                    onChange={(event) => handleChange(index, event)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    Start Date
                  </label>
                  <Input
                    type="month"
                    name="startDate"
                    value={item.startDate}
                    onChange={(event) => handleChange(index, event)}
                  />
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">
                    End Date
                  </label>
                  <div className="flex items-center gap-2">
                    <Input
                      type="month"
                      name="endDate"
                      value={item.endDate}
                      onChange={(event) => handleChange(index, event)}
                      disabled={item.isPresent}
                    />
                    <label className="flex items-center gap-1 text-xs">
                      <input
                        type="checkbox"
                        onChange={() => handlePresentToggle(index)}
                        checked={item.isPresent}
                      />
                      Present
                    </label>
                  </div>
                </div>

                <div className="col-span-2">
                  <RichTextEditor
                    index={index}
                    onRichTextEditorChange={(value) =>
                      handleRichTextEditor(value, "workSummery", index)
                    }
                    defaultValue={item.workSummary}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-between">
          <div className="flex gap-2">
            <Button variant="outline" onClick={AddNewExperience}>
              + Add Previous Experience
            </Button>
            <Button variant="outline" onClick={RemoveExperience}>
              - Remove
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default Experience;
